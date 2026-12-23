import React from "react";
import { Component } from "react";
import { FormattedMessage } from "react-intl";
import { Button } from "@/components/ui/button";
import { Container } from "../Report";
import Regulations from "../../utils/regulations";
import RequestEscalation from "../RequestEscalation";
import tracking from "../../utils/tracking";
import Recommendations from "./Recommendations";
import EmailSendButton from "../EmailSendButton";

class WhatsNext extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showEscalation: false,
    };
    this.reminderForm = React.createRef();
  }

  handleReminderFormSubmit = (e) => {
    e.preventDefault();
  }

  handleReminderEmailSendClick = (generateEmailFields) => {

    const formStatus  = this.reminderForm.current.reportValidity();
    if (!formStatus) return;

    this.setState({showEscalation: false});

    const data = {
      ...this.props,
    }

    const selectedAction = generateEmailFields(data);    
    selectedAction.run();

    tracking.trackSendReminderEmail(
      this.props.requestItem.companyUrl,
      this.props.requestItem.regulationType
    );  
  }

  buttons() {
    const { requestItem } = this.props;
    const authority = Regulations[requestItem.regulationType].dpa.longName;
    return (
      <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
        <li>
          <form onSubmit={this.handleReminderFormSubmit} ref={this.reminderForm}>
            <EmailSendButton
              id="ReminderSendButton"
              emailType="REMINDER"
              onClick={this.handleReminderEmailSendClick}
            >
              <FormattedMessage
                id="request.next.reminderButton"
                defaultMessage="Send the organization a reminder email"
              />
            </EmailSendButton>
          </form>
        </li>
        <li>
          <Button
            variant="outline"
            size="lg"
            type="button"
            className="h-auto min-h-14 w-full whitespace-normal py-3 leading-tight sm:w-auto"
            aria-expanded={this.state.showEscalation}
            aria-controls="escalationForm"
            onClick={() => this.setState({showEscalation: true})}
          >
            <FormattedMessage
              id="request.next.esclateButton"
              defaultMessage="Escalate to the { authority }"
              values={{
                authority: authority,
              }}
            />
          </Button>
        </li>
      </ul>
    )
  }

  render() {
    const { requestItem, days, selectedCompany, intl, status, children} = this.props;
    return (
      <section id="whatsNext" className="py-12 md:py-16">
        <Container>
          <div className="report-section">
            <h2 className="report-title px-0"><FormattedMessage id="request.next.whatsNext" defaultMessage="What's next" /></h2>
            <Recommendations
              requestItem={requestItem}
              days={days}
              selectedCompany={selectedCompany}
              status={status}
            />
            { this.props.status !== 'SUCCESS' && (
              this.buttons()
            )}
            { this.state.showEscalation && (
              <RequestEscalation
                requestItem={requestItem}
                intl={intl}
                status={status}
              />
            )}
          </div>
          {children}
        </Container>
      </section>
    );
  }
};
export default WhatsNext;
