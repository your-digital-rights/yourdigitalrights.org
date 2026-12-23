import {
  CompanyEmailHelperText,
  CompanyEmailLabelText,
  CompanyNameHelperText,
  CompanyNameLabelText,
  CompanyDomainLabelText,
  CompanyDomainHelperText,
  IdentifyingInfoHelperText,
  IdentifyingInfoLabelText,
  NameHelperText,
  NameLabelText,
  RegulationTypeText,
  RegulationTypeHelperText,
  FollowUpLabelText,
  YesFollowUpLabelText,
  NoFollowUpLabelText,
  FollowUpDetailsText,
  SubmitButtonText,
  FollowUpDetailsTextWarning,
  Headline,
  RequestTypeLabelText,
  AccessRequestLabelText,
  DeletionRequestLabelText,
} from "./text";
import { injectIntl, FormattedMessage } from "react-intl";
import React, { Component, Fragment } from "react";
import fetch from "isomorphic-fetch";
import tracking from "../../utils/tracking";
import {getRegulationbyGeolocation} from "../../utils/geolocation";
import { normalizeDomainInput } from "../../utils/domains";
import Regulations from "../../utils/regulations";
import EmailSendButton from "../EmailSendButton";
import { withRouter } from 'next/router'
import isEmail from 'validator/lib/isEmail';
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// One labelled field with its helper text, wired for screen readers.
function Field({ id, label, required, helper, children }) {
  return (
    <div className="mt-5 first:mt-0">
      <Label htmlFor={id}>
        <span>
          {label}
          {required && <span aria-hidden="true" className="text-ink-3"> *</span>}
        </span>
      </Label>
      <div className="mt-2">{children}</div>
      {helper && (
        <p id={`${id}-helper`} className="mt-1.5 text-sm leading-snug text-ink-3 [&_strong]:text-ink">
          {helper}
        </p>
      )}
    </div>
  );
}


const GEOLOCATION_IDLE_TIMEOUT_MS = 2000;
const REGULATION_OPTIONS = Object.entries(Regulations)
  .sort((a, b) => a[1].geography.localeCompare(b[1].geography))
  .map(([value, regulation]) => ({
    value,
    label: `${regulation.geography} (${regulation.displayName})`,
  }));

function createRequestUuid() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    // Generate a RFC4122-compliant v4 UUID from secure random bytes.
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
  }

  throw new Error("Secure random UUID API is unavailable");
}

class Form extends Component {
  constructor(props) {
    super(props);

    this.state = {
      uuid: null,
      hasSubmit: false,
      regulationType: "GDPR",
      requestType: "DELETION",
      followUp: "NO",
    };

    this.handlers = {};
    this.nameRef = React.createRef();
    this.identifyingInfoRef = React.createRef();
    this.companyNameRef = React.createRef();
    this.companyDomainRef = React.createRef();
    this.companyEmail = React.createRef();
    this.form = React.createRef();
    this.geolocationIdleHandle = null;
    this.geolocationTimeoutHandle = null;
    this.companyEmailValidationTimeout = null;
    this.isUnmounted = false;
  }

  componentDidMount() {
    const setRegulationFromGeolocation = async () => {
      const regulation = await getRegulationbyGeolocation();
      if (!this.isUnmounted && regulation) {
        this.setRegulation(regulation);
      }
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      this.geolocationIdleHandle = window.requestIdleCallback(() => {
        void setRegulationFromGeolocation();
      }, { timeout: GEOLOCATION_IDLE_TIMEOUT_MS });
      return;
    }

    this.geolocationTimeoutHandle = window.setTimeout(() => {
      void setRegulationFromGeolocation();
    }, 0);
  }

  componentWillUnmount() {
    this.isUnmounted = true;
    if (typeof window !== "undefined" && this.geolocationIdleHandle && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(this.geolocationIdleHandle);
    }
    if (this.geolocationTimeoutHandle) {
      window.clearTimeout(this.geolocationTimeoutHandle);
    }
    if (this.companyEmailValidationTimeout) {
      clearTimeout(this.companyEmailValidationTimeout);
    }
  }

  setRegulation = (regulationType) => {
    this.setState({ regulationType });
    if (this.props.onRegulationChange) {
      this.props.onRegulationChange(regulationType);
    }
  };

  handleInput = (name) => {
    if (!this.handlers[name]) {
      this.handlers[name] = (event) => {
        this.setState({ [name]: event.target.value });
        return true;
      };
    }
    return this.handlers[name];
  };

  handleCompanyEmailInput = (event) => {
    const value = event.target.value;
    if (this.companyEmailValidationTimeout) {
      clearTimeout(this.companyEmailValidationTimeout);
    }
    this.companyEmailValidationTimeout = setTimeout(() => {
      const companyEmailError = isEmail(value)
        ? ""
        : this.props.intl.formatMessage({
          id: "personalInfoForm.validEmail",
          defaultMessage: "Please enter a valid email.",
        });
      this.companyEmail.current.setCustomValidity(companyEmailError);
    }, 300);
  };

  invalidDomainMessage = () =>
    this.props.intl.formatMessage({
      id: "personalInfoForm.validDomain",
      defaultMessage: "Please enter a domain only, for example example.com",
    });

  handleCompanyDomainInput = (event) => {
    const value = event.target.value;
    if (this.companyDomainValidationTimeout) {
      clearTimeout(this.companyDomainValidationTimeout);
    }
    this.companyDomainValidationTimeout = setTimeout(() => {
      // An empty field is left to the browser's own "required" handling, so that
      // typing does not immediately complain before anything has been entered.
      const companyDomainError = !value.trim() || normalizeDomainInput(value)
        ? ""
        : this.invalidDomainMessage();
      this.companyDomainRef.current.setCustomValidity(companyDomainError);
    }, 300);
  };

  // Rewrite the field to the bare hostname once the visitor moves on, so that a
  // pasted "https://www.example.com/" becomes the "example.com" we will store
  // and submit, and they can see exactly what is being recorded.
  handleCompanyDomainBlur = () => {
    const field = this.companyDomainRef.current;
    if (!field || !field.value.trim()) {
      return;
    }

    const normalized = normalizeDomainInput(field.value);
    if (normalized) {
      field.value = normalized;
      field.setCustomValidity("");
    } else {
      field.setCustomValidity(this.invalidDomainMessage());
    }
  };

  handleFormSubmit = (e) => {
    e.preventDefault();
  };

  handleEmailSendClick = async (generateEmailFields) => {

    const status  = this.form.current.reportValidity();
    if (!status) return;
    

    const uuid = createRequestUuid();
    this.setState({ uuid });
    const { selectedCompany } = this.props;
    const requestType = this.state.requestType;
    const regulationType = this.state.regulationType;
    const followUp = this.state.followUp;

    const companyEmail = selectedCompany
      ? selectedCompany.email
      : this.companyEmail.current.value;

    const companyName = selectedCompany
      ? selectedCompany.name
      : this.companyNameRef.current.value;

    // A company picked from search carries the dataset's own key. A company
    // typed on the "add a company" form arrives as anything from a bare
    // hostname to a pasted "https://www.example.com/" address bar, so store the
    // normalised hostname instead: that is the form the dataset is keyed on, so
    // the request page will resolve it once the company has been catalogued.
    // Keep the raw entry if it cannot be parsed, rather than losing it.
    const companyUrl = selectedCompany
      ? selectedCompany.url
      : normalizeDomainInput(this.companyDomainRef.current.value)
        || this.companyDomainRef.current.value.trim();

    const reference = followUp === "YES" ? `(ref: ${uuid.split("-")[0]})` : "";

    const identifyingInfo = this.identifyingInfoRef.current.value;
    const name = this.nameRef.current.value;
    const lang = this.props.intl.locale;

    const data = { 
      identifyingInfo, 
      name, 
      uuid, 
      regulationType, 
      followUp, 
      companyEmail, 
      reference, 
      requestType, 
      companyName, 
      companyUrl, 
      lang 
    }
    
    const selectedAction = generateEmailFields(data);    
    selectedAction.run();

    void this.saveRequest(data);
    this.setState({ selectedActionName: selectedAction.name, hasSubmit: true });
    if (followUp === "YES") {
      tracking.trackFollwups(
        regulationType,
        requestType
      );
    }
    if (!selectedCompany && this.companyEmail.current.value) {
      this.addNewCompany();
    } else if (selectedCompany) {
      tracking.trackRequestComplete(
        selectedCompany.url,
        regulationType,
        requestType
      );
    }
    const thankYouUrl = `/thankyou?regulationType=${regulationType}&requestType=${requestType}&selectedActionName=${selectedAction.name}`;
    this.props.router.push(thankYouUrl, "/thankyou");
  }

  saveRequest = async (data) => {
    try {
      await fetch(
        "/api/save",
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: {
            "Content-Type": "application/json",
          },
          keepalive: true,
        }
      );
    } catch (error) {
      console.error("Failed to persist request record", error);
    }
  }

/*  onSupportButtonClick = (e) => {
    tracking.trackSupportClick(
      this.state.companyUrl,
    );
    window.location = "/support";
  }
*/
  async addNewCompany() {
    const companyEmail = this.companyEmail.current.value;
    const companyName = this.companyNameRef.current.value;
    // Submit the same normalised hostname that was stored on the request, so the
    // key that gets catalogued matches the key the request refers to.
    const rawDomain = this.companyDomainRef.current.value;
    const companyDomain = normalizeDomainInput(rawDomain) || rawDomain.trim();
    try {
      await fetch(
        "https://docs.google.com/forms/d/1hEsB-dmoqeS6pUbG-ODFxX1vOE__9-z2F5DHb94Dd3s/formResponse",
        {
          method: "POST",
          body: `emailAddress=${companyEmail}&entry.1191326521=${companyName}&entry.215439629=${companyDomain}`,
          headers: {
            Accept: "application/xml, text/xml, */*; q=0.01",
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          },
        }
      );
    }
    catch (e) {
      console.error(e)
    }
    tracking.trackAddNewOrg(companyDomain, companyName);
  }

  render() {
    const { selectedCompany } = this.props;

    return (
      <div data-nosnippet id="Form">
        <form
          onSubmit={this.handleFormSubmit}
          id="personalInfoForm"
          ref={this.form}
          className="report-section border-x border-b border-x-rule border-b-rule bg-surface px-5 pb-6 pt-5 sm:px-7 sm:pb-7"
        >
          <p className="mb-6 text-base font-semibold text-ink">{Headline}</p>

          <fieldset>
            <legend className="text-[0.9375rem] font-bold text-ink">
              {RequestTypeLabelText}
              <span aria-hidden="true" className="text-ink-3"> *</span>
            </legend>
            <RadioGroupPrimitive.Root
              name="request1"
              required
              value={this.state.requestType}
              onValueChange={(requestType) => this.setState({ requestType })}
              className="mt-2 grid grid-cols-2 border border-ink"
            >
              {[
                ["DELETION", DeletionRequestLabelText],
                ["ACCESS", AccessRequestLabelText],
              ].map(([value, text]) => (
                <RadioGroupPrimitive.Item
                  key={value}
                  value={value}
                  className="min-h-12 cursor-pointer border-l border-ink px-3 py-2.5 text-left text-[0.9375rem] font-semibold leading-snug text-ink outline-none transition-colors duration-150 first:border-l-0 hover:bg-brand-tint focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink data-[state=checked]:bg-orange data-[state=checked]:font-bold"
                >
                  {text}
                </RadioGroupPrimitive.Item>
              ))}
            </RadioGroupPrimitive.Root>
          </fieldset>

          <div className="mt-6">
            {!selectedCompany && (
              <Fragment>
                <Field id="companyName" label={CompanyNameLabelText} required helper={CompanyNameHelperText}>
                  <Input
                    ref={this.companyNameRef}
                    id="companyName"
                    defaultValue=""
                    required
                    aria-describedby="companyName-helper"
                    autoFocus={!selectedCompany}
                  />
                </Field>
                <Field id="companyDomain" label={CompanyDomainLabelText} required helper={CompanyDomainHelperText}>
                  <Input
                    ref={this.companyDomainRef}
                    id="companyDomain"
                    defaultValue=""
                    required
                    inputMode="url"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-describedby="companyDomain-helper"
                    onChange={this.handleCompanyDomainInput}
                    onBlur={this.handleCompanyDomainBlur}
                  />
                </Field>
                <Field id="companyEmail" label={CompanyEmailLabelText} required helper={CompanyEmailHelperText}>
                  <Input
                    ref={this.companyEmail}
                    id="companyEmail"
                    defaultValue=""
                    required
                    inputMode="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-describedby="companyEmail-helper"
                    onChange={this.handleCompanyEmailInput}
                  />
                </Field>
              </Fragment>
            )}
            <Field id="name" label={NameLabelText} required helper={NameHelperText}>
              <Input
                ref={this.nameRef}
                id="name"
                defaultValue=""
                required
                autoComplete="name"
                aria-describedby="name-helper"
                autoFocus={!!selectedCompany}
              />
            </Field>
            <Field id="regulationType" label={RegulationTypeText} required helper={RegulationTypeHelperText}>
              <NativeSelect
                id="regulationType"
                required
                value={this.state.regulationType}
                onChange={(event) => this.setRegulation(event.target.value)}
                aria-describedby="regulationType-helper"
              >
                {REGULATION_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field id="identifyingInfo" label={IdentifyingInfoLabelText} helper={IdentifyingInfoHelperText}>
              <Textarea
                ref={this.identifyingInfoRef}
                id="identifyingInfo"
                defaultValue=""
                rows={4}
                aria-describedby="identifyingInfo-helper"
              />
            </Field>
          </div>

          {selectedCompany && (
            <input type="hidden" name="companyUrl" value={selectedCompany.url} />
          )}

          <fieldset className="mt-7 border-t border-rule pt-5">
            <legend className="float-left w-full text-[0.9375rem] font-bold text-ink">{FollowUpLabelText}</legend>
            <RadioGroup
              name="followup1"
              value={this.state.followUp}
              onValueChange={(followUp) => this.setState({ followUp })}
              className="clear-both grid gap-3 pt-3 sm:grid-cols-2"
              aria-describedby="followUp-helper"
            >
              {[
                ["YES", YesFollowUpLabelText],
                ["NO", NoFollowUpLabelText],
              ].map(([value, text]) => (
                <div key={value} className="flex items-start gap-2.5">
                  <RadioGroupItem value={value} id={`followUp-${value}`} className="mt-px" />
                  <Label htmlFor={`followUp-${value}`} className="cursor-pointer text-base font-semibold leading-snug">
                    {text}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            <div id="followUp-helper" className="mt-3 flex flex-col gap-2 text-sm leading-snug text-ink-3 [&_strong]:font-normal">
              <p>{FollowUpDetailsText}</p>
              <p>{FollowUpDetailsTextWarning}</p>
            </div>
          </fieldset>

          <div className="mt-7">
            <EmailSendButton
              id="EmailSendButton"
              emailType={this.state.requestType}
              onClick={this.handleEmailSendClick}
            >
              {SubmitButtonText}
            </EmailSendButton>
            <p id="send-hint" className="mt-3 max-w-[52ch] text-sm leading-snug text-ink-3">
              {selectedCompany && selectedCompany.email ? (
                <FormattedMessage
                  id="personalInfoForm.sendHint"
                  defaultMessage="Your request opens in your own email, addressed to {email}. Nothing goes out until you press send."
                  values={{ email: <span className="font-semibold text-ink-2 [overflow-wrap:anywhere]">{selectedCompany.email}</span> }}
                />
              ) : (
                <FormattedMessage
                  id="personalInfoForm.sendHintGeneric"
                  defaultMessage="Your request opens in your own email. Nothing goes out until you press send."
                />
              )}
            </p>
          </div>
        </form>
      </div>
    );
  }
}
export default withRouter(injectIntl(Form));
