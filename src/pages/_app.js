import Head from 'next/head'
import '../styles/globals.css';
import { sourceSans } from '../styles/fonts';
import { IntlProvider } from "react-intl"
import { useRouter } from "next/router"
import { DefaultSeo } from 'next-seo';
import SEO from '../next-seo.config';
import PropTypes from 'prop-types';
import LazyAnalytics from '../components/LazyAnalytics';

export default function MyApp(props) {
  const { Component, pageProps } = props;
  const router = useRouter();
  const { locale, defaultLocale } = router;
  const messages = pageProps.messages || {};

  return (
      <>
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--font-source-sans:${sourceSans.style.fontFamily};}`,
          }}
        />
        <DefaultSeo {...SEO} />
        <Head>
          <meta name="viewport" content="initial-scale=1, width=device-width" />  
        </Head>
        <IntlProvider
          locale={locale}
          defaultLocale={defaultLocale}
          messages={messages}
          wrapRichTextChunksInFragment
          onError={(err) => {
            if (err.code === "MISSING_TRANSLATION") {
              console.warn("Missing translation", err.message);
              return;
            }
            throw err;
          }}
        >
          <Component {...pageProps} />
          <LazyAnalytics />
      </IntlProvider>
    </>
  );
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired,
};
