import { useIntl, FormattedMessage, FormattedNumber } from "react-intl";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import Subscribe from "../components/Subscribe";
import { NextSeo } from 'next-seo';
import {generateCanonical, generateLangLinks} from "../utils/langUtils";
import fetch from "isomorphic-fetch";
import { withRouter } from "next/router";
import useSwr from 'swr'
import { LoaderCircleIcon } from "lucide-react";
import { Container, PageHead, ReportSection, linkClass } from "../components/Report";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

function getTable(data, bucket, message) {
  if (!(bucket in data)) return null;
  return (
    <ReportSection title={message} titleAs="h3">
      <Table>
        <TableBody>
          {data[bucket].map((row) => (
            <TableRow key={row.companyUrl}>
              <TableCell className="w-20 text-right font-bold"><FormattedNumber value={row.requestCount} /></TableCell>
              <TableCell>
                <a className={linkClass} href={`/d/${row.companyUrl}`} target="_blank" rel="noreferrer noopener">
                  {row.companyUrl}
                </a>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportSection>
  );
}

const fetcher = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Statistics request failed: ${res.status}`);
    return res.json();
  });

const Stats = ({ router}) => {
  const intl = useIntl();
  const Description = intl.formatMessage({id: "stats.description", defaultMessage: "Data protection request statistics."});
  const BaseURL = "/stats";

  const { data, error } = useSwr('/api/statistics', fetcher);

  return (
    <div>
      <NextSeo
        title = {intl.formatMessage({id: "stats.title", defaultMessage: "Request Statistics"})}
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />    
      <Nav />
      <main className="pb-16 md:pb-20">
        <PageHead
          title={<FormattedMessage id="stats.statsTitle" defaultMessage="Request Statistics" />}
          lead={
            <FormattedMessage
              id="stats.statsSubTitle"
              defaultMessage="Our mission is to help individuals regain control of their online privacy by empowering them to request that organizations delete or provide a copy of their personal information. The following statistics show which organizations have received the most requests for different time periods."
            />
          }
        />
        <Container>
          { data && (
            <>
              <p className="mb-10 text-2xl font-bold text-ink">
                <FormattedMessage
                  id="stats.total"
                  defaultMessage="Total requests sent: {requestCount, number}"
                  values={{ requestCount: data ? data['total'] : "..."}}
                />
              </p>
              <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
                {getTable(data, 'week', <FormattedMessage id="stats.titleWeek" defaultMessage="Top requests this week" />)}
                {getTable(data, 'month', <FormattedMessage id="stats.titleMonth" defaultMessage="Top requests this month" />)}
                {getTable(data, 'year', <FormattedMessage id="stats.titleYear" defaultMessage="Top requests this year" />)}
                {getTable(data, 'alltime', <FormattedMessage id="stats.titleAlltime" defaultMessage="Top all-time requests" />)}
              </div>
            </>
          )}
          { error && !data && (
            <p className="report-section pt-6 text-lg text-ink-2" role="alert">
              <FormattedMessage
                id="stats.unavailable"
                defaultMessage="Statistics are not available right now. Please try again later."
              />
            </p>
          )}
          { !data && !error && (
            <div className="flex h-52 items-center justify-center md:h-[32rem]" role="status" aria-busy="true">
              <LoaderCircleIcon aria-hidden="true" className="size-12 animate-spin text-brand" />
            </div>
          )}
        </Container>
      </main>
      <Subscribe page="org"/>
      <Footer showRoadmap={false} />
    </div>
  );
};

export async function getStaticProps({ locale }) {
  const { getLocaleMessages } = await import('../utils/localeMessages');
  return {
    props: {
      messages: await getLocaleMessages(locale, 'stats'),
    },
  };
}

export default withRouter(Stats);
