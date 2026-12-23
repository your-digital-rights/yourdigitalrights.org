import { Title } from "./text";
import { cn } from "cn";
import { Container } from "../Report";

const items = [
  { name: "Fast Company", image: "/images/press/fastcompany.png", url: "https://www.fastcompany.com/90310803/here-are-the-data-brokers-quietly-buying-and-selling-your-personal-information" },
  { name: "Business Insider", image: "/images/press/business-insider.png", url: "https://www.businessinsider.com/how-to-delete-yourself-from-the-internet?IR=T" },
  { name: "Wired", image: "/images/press/wired.png", url: "https://www.wired.com/story/delete-yourself-from-internet/" },
  //{ name: "Karspesky", image: "/images/press/kaspersky_b.png", url: "https://www.kaspersky.com/resource-center/preemptive-safety/how-to-stop-data-brokers-from-selling-your-personal-information" },
  { name: "How To Geek", image: "/images/press/howtogeek.png", url: "https://www.howtogeek.com/570124/how-to-delete-your-personal-information-from-people-finder-sites/" },
  //{ name: "MSN", image: "/images/press/msn.png", url: "https://www.msn.com/en-us/news/technology/how-to-delete-yourself-from-the-internet-with-5-different-methods/ar-BB1aZJ4A?li=BBnb7Kz" },
  { name: "The Sun", image: "/images/press/the-sun.png", url: "https://www.the-sun.com/tech/7794302/billions-facebook-photos-scraped-ai-police-lineup/" },
  { name: "Vanity Fair", image: "/images/press/vanity-fair.png", url: "https://www.vanityfair.fr/article/6-facons-de-disparaitre-internet-pour-toujours" },
  //{ name: "Bed Credit", image: "/images/press/bc-logo-2x.png", url: "https://www.badcredit.org/news/yourdigitalrights-offers-digital-privacy-resources/" },
  { name: "Norton", image: "/images/press/norton-logo.png", url: "https://us.norton.com/blog/how-to/how-to-remove-personal-information-from-internet" },
  
];


const PressCoverage = () => {
  return (
    <section aria-labelledby="press-title" className="pb-12 md:pb-16">
      <Container>
        <div className="report-section flex flex-col gap-5 pt-4 lg:flex-row lg:items-center lg:gap-10">
          <h2 id="press-title" className="report-title shrink-0 p-0">
            {Title}
          </h2>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-5">
            {items.map((item, index) => (
              <li key={item.url} className={cn(index >= 4 && "hidden md:block")}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block opacity-70 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0"
                >
                  <img src={item.image} alt={item.name} loading="lazy" className="h-6 w-auto max-w-[8.5rem] object-contain md:h-7" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};
export default PressCoverage;
