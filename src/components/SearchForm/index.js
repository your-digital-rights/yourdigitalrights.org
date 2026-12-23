import React from "react";
import { Component } from "react";
import Downshift from "downshift";
import { FormattedMessage, injectIntl } from "react-intl";
import { LoaderCircleIcon, SearchIcon } from "lucide-react";
import { cn } from "cn";
import { fetchDomains } from "../../utils/domains";
import tracker from "../../utils/tracking";
import Router from "next/router";
import ImageWithFallback from '../../utils/image';


class Form extends Component {
  state = {
    searchResults: [],
    companyNameSearch: "",
    companies: null,
    companiesLoaded: false,
    loadingCompanies: false,
  };

  constructor(props) {
    super(props);
    this.searchTimeout = null;
    this.companiesPromise = null;
  }

  componentWillUnmount() {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }

  ensureCompaniesLoaded = async () => {
    if (this.state.companiesLoaded && this.state.companies) {
      return this.state.companies;
    }

    if (!this.companiesPromise) {
      this.setState({ loadingCompanies: true });
      this.companiesPromise = fetchDomains()
        .then(companies => {
          if (!companies || !companies.Domains) {
            return null;
          }

          const normalizedDomains = companies.Domains.map(company => ({
            ...company,
            searchTermsLower: String(company.searchTerms || '').toLowerCase(),
            urlLower: String(company.url || '').toLowerCase(),
          }));
          const normalizedCompanies = {
            ...companies,
            Domains: normalizedDomains,
          };

          this.setState({
            companies: normalizedCompanies,
            companiesLoaded: true,
            loadingCompanies: false,
          });
          return normalizedCompanies;
        })
        .catch(error => {
          console.error(error);
          this.setState({
            loadingCompanies: false,
          });
          this.companiesPromise = null;
          return null;
        });
    }

    return this.companiesPromise;
  };

  handleInput = async (e) => {
    const searchValue = e.target.value;
    this.setState({
      companyNameSearch: searchValue,
    });

    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    this.searchTimeout = setTimeout(() => {
      this.searchCompanies(searchValue);
    }, 300);
  };

  onItemSelected = (org) => {
    if (org.url) {
      tracker.trackSearch(org.url);
      Router.push("/d/[domain]/", "/d/" + org.url + "/");
    } else {
      Router.push("/d/[domain]/", "/d/add/");
    }
  };

  async searchCompanies(search) {
    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) {
      this.setState({
        searchResults: [],
      });
      return;
    }

    const companies = this.state.companies || await this.ensureCompaniesLoaded();
    if (!companies || !companies.Domains) {
      this.setState({
        searchResults: [],
      });
      return;
    }

    const addResult = (result, collection, seenUrls) => {
      if (!seenUrls.has(result.url)) {
        seenUrls.add(result.url);
        collection.push(result);
      }
    };
    const searchResults = [];
    const seenUrls = new Set();

    for (const company of companies.Domains) {
      if (
        company.searchTermsLower.startsWith(normalizedSearch) ||
        company.searchTermsLower.includes(`, ${normalizedSearch}`)
      ) {
        addResult(company, searchResults, seenUrls);
      }
      if (searchResults.length === 5) {
        break;
      }
    }

    if (searchResults.length < 5) {
      for (const company of companies.Domains) {
        if (company.urlLower.startsWith(normalizedSearch)) {
          addResult(company, searchResults, seenUrls);
        }
        if (searchResults.length === 5) {
          break;
        }
      }
    }

    this.setState({
      searchResults,
    });
  }

  renderInput = (inputProps) => {
    const { autoFocus = true, size = "lg" } = this.props;
    const label = this.props.intl.formatMessage({
      id: "search.companyPlaceholder",
      defaultMessage: "Search for an organization"
    });
    const loading = this.state.companyNameSearch && this.state.loadingCompanies;
    return (
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className={cn("pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink", size === "lg" ? "size-6" : "size-5")}
        />
        <input
          {...inputProps}
          id="companyNameSearch"
          type="search"
          onInput={this.handleInput}
          value={this.state.companyNameSearch}
          placeholder={label}
          aria-label={label}
          autoComplete="off"
          autoFocus={autoFocus}
          className={cn(
            "w-full appearance-none border border-ink bg-surface pr-12 text-ink outline-none transition-[box-shadow,border-color] duration-150 placeholder:text-ink-3 hover:border-brand focus-visible:border-brand focus-visible:shadow-[inset_0_0_0_1px_var(--brand)] [&::-webkit-search-cancel-button]:hidden",
            size === "lg" ? "h-14 pl-13 text-lg" : "h-11 pl-11 text-base"
          )}
        />
        {loading ? (
          <LoaderCircleIcon aria-hidden="true" className="absolute top-1/2 right-4 size-5 -translate-y-1/2 animate-spin text-brand" />
        ) : null}
      </div>
    );
  };

  renderSuggestion = ({ result, i, highlightedIndex, itemProps }) => {
    const isHighlighted = highlightedIndex === i;
    const src = `https://logo.uplead.com/${result.url}`;
    return (
      <li
        key={result.url}
        {...itemProps}
        className={cn(
          "search-result flex min-h-12 cursor-pointer items-center gap-3 border-t border-rule-soft px-4 py-2 text-base text-ink first:border-t-0",
          isHighlighted && "bg-brand-tint"
        )}
      >
        <ImageWithFallback
          role="presentation"
          src={src}
          width={24}
          height={24}
          sizes="24px"
          alt=""
          fallbackSrc="/images/Keep-it-private.png"
        />
        <span id={`search-result-${result.url}`} className="min-w-0 truncate">
          {`${result.name} (${result.url})`}
        </span>
      </li>
    );
  };

  render() {
    return (
      <form id="searchForm" role="search" onSubmit={(e) => e.preventDefault()} className={cn("w-full", this.props.className)}>
        <Downshift
          id={this.props.id || "organization-search"}
          onSelect={this.onItemSelected}
          itemToString={(result) => result && result.name}
          defaultHighlightedIndex={0}
        >
          {({ getInputProps, getItemProps, getMenuProps, isOpen, highlightedIndex }) => (
            <div className="relative">
              {this.renderInput(getInputProps())}
              <ul
                {...getMenuProps()}
                className={cn(
                  "absolute inset-x-0 top-full z-30 border border-t-0 border-ink bg-surface shadow-float",
                  !isOpen && "hidden"
                )}
              >
                {isOpen && (
                  <>
                    {this.state.searchResults.map((result, i) =>
                      this.renderSuggestion({
                        result,
                        i,
                        itemProps: getItemProps({ item: result, index: i }),
                        highlightedIndex,
                      })
                    )}
                    <li
                      {...getItemProps({ item: {}, index: this.state.searchResults.length })}
                      className={cn(
                        "flex min-h-12 cursor-pointer items-center border-t border-rule px-4 py-2 text-base text-ink-2",
                        highlightedIndex === this.state.searchResults.length && "bg-brand-tint"
                      )}
                    >
                      <span>
                        <strong className="text-ink">
                          <FormattedMessage id="search.noResults" defaultMessage="Can't find an organization?" />
                        </strong>{" "}
                        <FormattedMessage id="search.noResultsMore" defaultMessage="Click here to add one" />
                      </span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          )}
        </Downshift>
      </form>
    );
  }
}
export default injectIntl(Form);
