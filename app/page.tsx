import Image from "next/image";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-(--container-page) px-4 pt-12">
      <header>
        <h1>
          <span className="font-bold">{site.firstName}</span> {site.lastName}
        </h1>
        <p>{site.description}</p>
      </header>

      <article className="after:block after:clear-both after:content-['']">
        <figure className="mb-6 w-full sm:float-right sm:mb-2 sm:ml-8 sm:w-[30%]">
          <Image
            src={site.profileImage}
            alt={site.fullName}
            width={800}
            height={800}
            priority
            className="w-full rounded shadow-[0_2px_5px_0_rgba(0,0,0,0.16),0_2px_10px_0_rgba(0,0,0,0.12)]"
          />
        </figure>

        <p>
          I build AI-driven and customer-obsessed products that solve problems
          at scale. My work is defined by high-impact execution across
          engineering, product strategy, and rapid prototyping.
        </p>

        <p>
          <strong className="font-medium">Proven Impact &amp; Scale:</strong> As
          a former Founder, I scaled a{" "}
          <a href="https://courseer.co/" target="_blank" rel="noreferrer">
            SaaS tool
          </a>{" "}
          to 3,600+ students, processing 5M+ automated checks daily with sub-4s
          latency. I also served as AI Engineer (Contract) at Sevaro Health
          (Series B, $39M), where I architected an AI pipeline for
          credentialing, defining product strategy to target 40% faster
          turnaround and accelerating revenue realization. My previous work at
          Intel improved internal data microservices efficiency by 15%+.
        </p>

        <p>
          <strong className="font-medium">Core Expertise:</strong> I am
          proficient in Python, TypeScript, React, SQL, LangChain/LangGraph,
          PyTorch, AWS/GCP, and Docker. I have a strong track record of rapidly
          shipping MVPs, demonstrated by winning several major AI and
          engineering hackathons (sponsored by OpenAI, AWS, Zoom, Datadog, and
          TIAA).
        </p>

        <p className="mb-0">
          I recently graduated with an M.Eng. in Computer Science from Cornell,
          supported by the James H. &amp; Marilyn H. Simons Graduate Fellowship.
          I&rsquo;m currently a Software Engineer 2 at Microsoft OCTO, where I
          help drive applied AI adoption across products and services by working
          closely with partner teams. Let&rsquo;s connect!
        </p>
        <SocialLinks />
      </article>
    </div>
  );
}
