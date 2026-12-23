import { useRef, useState, useEffect } from 'react';
import { FormattedMessage } from "react-intl";
import Regulations from "../../utils/regulations";
import {getCountryCode} from "../../utils/geolocation";
import tracking from "../../utils/tracking";
import EmailSendButton from "../EmailSendButton";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

const RequestEscalation = ({ intl, requestItem, status }) => {
  const form = useRef();
  const regulation = Regulations[requestItem.regulationType];
  const defaultDPAAction = regulation.dpa.defaultAction;
  const authority = regulation.dpa.longName;
  const geographies = regulation.dpa.geographies;
  const defaultGeographyCode = geographies[0].countryCode;
  const [geograpghy, setGeograpghy] = useState(defaultGeographyCode);
  const [complaintText, setcomplaintText] = useState("");

  useEffect(() => {
    const getGeoCode = async () => {
      let countryCode = await getCountryCode();
      if (geographies.filter(geo => geo.countryCode === countryCode).length > 0) {
        setGeograpghy(countryCode);
      }
      else {
        setGeograpghy(defaultGeographyCode);
      }
    }
    getGeoCode();
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
  }


  const handleEscalationEmailClick = (generateEmailFields) => {
    const uuid = requestItem.id;
    const formStatus  = form.current.reportValidity();
    if (!formStatus) return;

    const geo = geographies.filter(geo => geo.countryCode === geograpghy)[0];  

    fetch(
      "/api/registerEscalation",
      {
        method: "POST",
        body: JSON.stringify({ 
          "uuid": uuid, 
          "dpaCountryCode":  geograpghy
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = {
      geo,
      requestItem,
      complaintText,
      status
    }
    const selectedAction = generateEmailFields(data);    
    selectedAction.run();

    tracking.trackEscalationRequest(
      geograpghy,
      requestItem.companyUrl,
    );
  }

  const handleEscalationFormClick = (e) => {
    const uuid = requestItem.id;
    const dpaCountryCode = regulation.dpa.geographies[0].countryCode;
    
    fetch(
      "/api/registerEscalation",
      {
        method: "POST",
        body: JSON.stringify({ 
          "uuid": uuid, 
          "dpaCountryCode":  dpaCountryCode
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    tracking.trackEscalationRequest(
      dpaCountryCode,
      requestItem.companyUrl,
    );
  }

  const panel = "mt-6 max-w-[54rem] border border-rule border-t-[3px] border-t-ink bg-surface p-5 sm:p-7";
  const prose = "max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink-2 [&_a]:font-bold [&_a]:text-brand [&_a]:underline";

  return (
    <div id="escalationForm">
      { defaultDPAAction === "email" && (
        <form className={panel} onSubmit={handleFormSubmit} ref={form}>
          <div>
            <Label htmlFor="location">
              {intl.formatMessage({ id: "requestEscalation.geography", defaultMessage: "Location" })}
              <span aria-hidden="true" className="text-ink-3"> *</span>
            </Label>
            <NativeSelect
              id="location"
              required
              value={geograpghy}
              onChange={e => setGeograpghy(e.target.value)}
              aria-describedby="location-helper"
              wrapperClassName="mt-2"
            >
              {regulation.dpa.geographies.map((geo) => (
                <option key={geo.countryCode} value={geo.countryCode}>{geo.name}</option>
              ))}
            </NativeSelect>
            <p id="location-helper" className="mt-1.5 text-sm text-ink-3">
              {intl.formatMessage({
                id: "requestEscalation.geographyText ",
                defaultMessage: "Please select your place of residence",
              })}
            </p>
          </div>
          <div className="mt-5">
            <Label htmlFor="complaint">
              {intl.formatMessage({ id: "requestEscalation.complaint", defaultMessage: "Additional details" })}
            </Label>
            <Textarea
              id="complaint"
              value={complaintText}
              onChange={e => setcomplaintText(e.target.value)}
              rows={4}
              aria-describedby="complaint-helper"
              className="mt-2"
            />
            <p id="complaint-helper" className="mt-1.5 text-sm text-ink-3">
              {intl.formatMessage({
                id: "requestEscalation.complaintText",
                defaultMessage: "Please explain why you are not satisfied with how the organization has dealt with your request",
              })}
            </p>
          </div>
          <div className="mt-7">
            <EmailSendButton
              id="EscalationSendButton"
              emailType="ESCALATION"
              onClick={handleEscalationEmailClick}
            >
              <FormattedMessage id="requestEscalation.submit" defaultMessage="Review and Send" />
            </EmailSendButton>
          </div>
        </form>
      )}
      { defaultDPAAction === "form" && (
        <form className={panel} onSubmit={handleFormSubmit} ref={form}>
          <p className={prose}>
            <FormattedMessage
              id="requestEscalation.formDisclamer"
              defaultMessage="In order to escalate your request you will need to complete a form on the {authority} website. Click the button bellow to open the form in a new tab."
              values={{
                authority: authority,
              }}
            />
          </p>
          <Button asChild size="lg" className="mt-6">
            <a href={regulation.dpa.requestFormURL} onClick={handleEscalationFormClick} target="_blank" rel="noopener noreferrer">
              <FormattedMessage
                id="requestEscalation.esclateButtonForm"
                defaultMessage="Open Escalation Form"
              />
            </a>
          </Button>
        </form>
      )}
      { defaultDPAAction === "phone" && (
        <div className={panel}>
          <p className={prose}>
            <FormattedMessage
              id="requestEscalation.phoneDisclamer"
              defaultMessage="In order to escalate your request please call the {authority} on {phone}."
              values={{
                authority: authority,
                phone: <a href={`tel:${regulation.dpa.phoneNumber}`}>{regulation.dpa.phoneNumber}</a>,
              }}
            />
          </p>
        </div>
      )}
    </div>
  );
};
export default RequestEscalation;
