import React from "react";
import tracking from "../../utils/tracking";
import { FormattedMessage } from "react-intl";
import fetch from "isomorphic-fetch";
import { useRouter } from 'next/router'
import { Button } from "@/components/ui/button";

const DeletePII = ({ uuid }) => {
  const router = useRouter();
  const ref = uuid ? uuid.split("-")[0] : "";
  const [dataDeleted, updateDataDeleted] = React.useState();
  
  const trackDeletePII = (type) => {
    tracking.trackDeletePII(type);
  };

  const onClick = (type) => {
    const params = {
      uuid: uuid,
      type: type,
    };

    const res = fetch(
      "/api/delete",
      {
        method: "POST",
        body: JSON.stringify(params),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    
    trackDeletePII("Delete " + type + " PII");
    updateDataDeleted(type);
  };

  const prose = "mt-4 max-w-[62ch] text-lg leading-relaxed text-ink-2 [&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px]";

  return (
    <div id="deletePII" className="report-section max-w-[54rem] border-x border-b border-x-rule border-b-rule bg-surface px-5 pb-8 pt-6 sm:px-8" aria-live="polite">
      <h1 className="text-[2.25rem] font-black leading-[1.05] tracking-[-0.015em] text-brand md:text-[2.875rem]">
        <FormattedMessage id="deletePII.heading" defaultMessage="Delete my data" />
      </h1>
      { !dataDeleted &&
        <>
          <p className={prose}>
            <FormattedMessage
              id="deletePII.intro"
              defaultMessage="Your personal data will be automatically deleted 120 days after a request was made, however you can choose to delete your data now. Do you wish to delete the data which is associated with this request (ref: {ref}), or with all of your requests?"
              values={{
                ref: <a target="_blank" href={`/r/${uuid}`} rel="noreferrer noopener">{ref}</a>,
              }}
            />
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button type="button" size="lg" onClick={() => onClick('request')}>
              <FormattedMessage id="deletePII.deleteSpecificPII" defaultMessage="This request" />
            </Button>
            <Button type="button" size="lg" variant="outline" onClick={() => onClick('all')}>
              <FormattedMessage id="deletePII.deleteAllPII" defaultMessage="All requests" />
            </Button>
          </div>
        </>
      }
      { dataDeleted == 'all' &&
        <p className={prose}>
          <FormattedMessage
            id="deletePII.doneAll"
            defaultMessage="We have successfully deleted the personal data associated with all of your requests."
          />
        </p>
      }
      { dataDeleted == 'request' &&
        <p className={prose}>
          <FormattedMessage
            id="deletePII.doneRequest"
            defaultMessage="We have successfully deleted the personal data associated with this request."
          />
        </p>
      }
    </div>
  );
};

export default DeletePII;
