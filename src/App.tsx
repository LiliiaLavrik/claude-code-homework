import { DecisionCard } from './components/DecisionCard'
import { Feature } from './components/Feature'
import { Heading } from './components/Heading'
import { Nav } from './components/Nav'
import { Screen } from './components/Screen'
import { ScreenCard } from './components/ScreenCard'
import { Section } from './components/Section'
import { StatCard } from './components/StatCard'
import { Timeline } from './components/Timeline'
import {
  decisions,
  impact,
  insights,
  meta,
  nextSteps,
  phases,
  portfolioUrl,
  principles,
  snapshot,
} from './nextshipContent'

const bodyText = 'text-base leading-relaxed font-light md:text-lg'

function App() {
  return (
    <>
      <Nav portfolioUrl={portfolioUrl} />

      <main>
        {/* Hero */}
        <Section tone="dark" className="!pb-0">
          <p className="mb-6 text-sm font-light uppercase tracking-[0.2em] opacity-70">
            Case study · Product design
          </p>
          <Heading as="h1" size="lg" bold="NextShip" light="— a hiring platform for the maritime industry" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed font-light opacity-90">
            Four years of designing a role-based marketplace that connects 19,000+ seafarers with
            shipowners and crew agencies across iOS, Android and web.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 md:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-light uppercase tracking-widest opacity-60">
                  {item.label}
                </dt>
                <dd className="mt-1 text-base font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>

          <Screen
            src="/nextship/search.jpg"
            alt="Employer search for seafarers on desktop"
            className="mt-16 translate-y-16 md:translate-y-24"
          />
        </Section>

        {/* Snapshot */}
        <Section tone="mint" className="!pt-36 md:!pt-52">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {snapshot.map((stat, i) => (
              <StatCard key={stat.label} {...stat} tone={i % 2 === 0 ? 'dark' : 'light'} />
            ))}
          </div>
        </Section>

        {/* Challenge */}
        <Section id="challenge" tone="white" eyebrow="The challenge">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading
              bold="Complex document workflows"
              light="that still enable fast hiring decisions"
            />
            <p className={`${bodyText} mt-8`}>
              Maritime hiring is document-heavy and time-sensitive. Seafarers manage passports,
              visas, certificates, and sea service records, while shipowners need fast screening and
              reliable availability data. The product had to support high data density without
              turning profiles into “spreadsheets”.
            </p>
            <p className={`${bodyText} mt-4`}>
              It is also a two-sided marketplace with very uneven sides: 19,026 seafarers for 204
              companies. Every flow had to be fast for employers and forgiving for seafarers.
            </p>
          </div>
        </Section>

        {/* Role */}
        <Section id="role" tone="mint" eyebrow="My role">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading bold="Product" light="/ UI-UX Designer" />
            <p className={`${bodyText} mt-8`}>
              As part of a cross-functional team, I was responsible for designing and evolving the
              role-based experience across web and mobile. I defined information architecture,
              shaped key user flows, and translated business requirements into scalable interface
              solutions across three interconnected accounts.
            </p>
          </div>
          <div className="mt-16">
            <Timeline phases={phases} />
          </div>
        </Section>

        {/* Insights */}
        <Section tone="white" eyebrow="Research & insights">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading bold="Let the data" light="shape the product" />
            <p className={`${bodyText} mt-8`}>
              Metrics were reviewed every sprint to prioritize between seafarer onboarding and
              company-side tooling. Three signals changed the direction of the design.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {insights.map((item) => (
              <article
                key={item.data}
                className="flex flex-col gap-4 rounded-2xl bg-mint p-6 md:p-8"
              >
                <p className="text-2xl font-semibold">{item.data}</p>
                <p className="text-base leading-relaxed font-light">{item.insight}</p>
                <p className="mt-auto border-t border-pine/15 pt-4 text-sm leading-relaxed">
                  <span className="font-medium text-brand">Design response · </span>
                  <span className="font-light">{item.decision}</span>
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* Decisions */}
        <Section id="decisions" tone="mint" eyebrow="Key design decisions">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading bold="Four decisions" light="that defined the product" />
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {decisions.map((item, i) => (
              <DecisionCard key={item.title} index={i + 1} {...item} />
            ))}
          </div>
        </Section>

        {/* Seafarer account */}
        <Section id="accounts" tone="white">
          <Feature
            bold="Seafarer"
            light="Account"
            badge="B2C"
            image="/nextship/seafarer-mobile.jpg"
            alt="Seafarer mobile app: profile, applied jobs and home screens"
          >
            <p className={bodyText}>
              The seafarer account is built as a modular profile system that keeps candidates “ready
              to apply”: core personal data, rank &amp; experience, and availability signals that
              shipowners can scan in seconds. The structure supports progressive completion without
              sacrificing readability.
            </p>
            <div>
              <p className={bodyText}>
                We designed the system around <strong className="font-semibold">three principles</strong>:
              </p>
              <ul className="mt-4 flex list-disc flex-col gap-3 pl-6 text-base font-light md:text-lg">
                {principles.map((item) => (
                  <li key={item.title}>
                    <strong className="font-semibold">{item.title}</strong> — {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </Feature>
        </Section>

        <Section tone="mint">
          <div className="grid gap-16 md:grid-cols-2">
            <ScreenCard
              bold="Document"
              light="Vault"
              image="/nextship/documents.jpg"
              alt="Passports section of the document vault"
            >
              Documents are centralized into a single vault covering passports, visas, licenses, and
              certificates with clear expiry visibility. This reduces last-minute surprises and
              makes compliance status understandable for both the seafarer and the employer.
            </ScreenCard>
            <ScreenCard
              bold="Actions &"
              light="Communication"
              image="/nextship/chats.jpg"
              alt="Chat between a seafarer and a shipowner"
            >
              The seafarer flow combines three job-critical actions: applying to vacancies, staying
              responsive in chat, and activating optional services that improve visibility and
              application efficiency. The UX keeps these actions close to the profile context to
              avoid “lost conversation” and repeated questions.
            </ScreenCard>
          </div>
          <div className="mt-16 grid gap-16 md:grid-cols-2">
            <Screen src="/nextship/profile.jpg" alt="Seafarer profile user card with certificates" />
            <Screen src="/nextship/vacancies.jpg" alt="Job search with filters and vacancy list" />
          </div>
        </Section>

        {/* Employers account */}
        <Section tone="white">
          <Feature
            bold="Employers"
            light="Account"
            badge="B2B"
            image="/nextship/employer-mobile.jpg"
            alt="Employer mobile app: chats, vacancy statistics and vessel information"
            reverse
          >
            <p className={bodyText}>
              Shipowners get a hiring workspace optimized for fast screening: powerful search with
              filters, candidate cards with key signals (experience, availability, document status),
              and quick actions for shortlisting and messaging.
            </p>
          </Feature>
          <Screen
            src="/nextship/search.jpg"
            alt="Search for seafarers with candidate cards"
            className="mt-16"
          />
        </Section>

        <Section tone="mint">
          <div className="grid gap-16 md:grid-cols-2">
            <ScreenCard
              bold="Vacancy"
              light="lifecycle"
              image="/nextship/vacancy-manager.jpg"
              alt="Vacancy manager: creation form and vacancy list"
            >
              Vacancy Manager supports structured vacancy creation with maritime parameters and lets
              shipowners manage the full lifecycle — publish, edit, disable, and iterate without
              rebuilding postings. Requests and candidate progress stay attached to the vacancy
              context.
            </ScreenCard>
            <ScreenCard
              bold="Insights &"
              light="Monetization"
              image="/nextship/statistics.jpg"
              alt="Statistics dashboard with demand patterns"
            >
              The product connects hiring decisions with visibility and control: statistics
              dashboards show demand patterns, and billing turns paid features into a productivity
              toolkit (alerts, candidate management, matching, database access) with clear value
              framing.
            </ScreenCard>
          </div>
          <Screen src="/nextship/store.jpg" alt="Store with paid services and payment form" className="mt-16 md:w-1/2" />
        </Section>

        {/* Admin */}
        <Section tone="white">
          <Feature
            bold="Trust &"
            light="operations"
            badge="Admin"
            image="/nextship/admin-roles.jpg"
            alt="Admin roles and permissions editor"
          >
            <p className={bodyText}>
              Admin tools maintain marketplace trust through moderation workflows: reviewing
              submissions, validating companies and data, and making decisions traceable with clear
              statuses and quick actions.
            </p>
            <p className={bodyText}>
              The admin layer also acts as the system backbone: role-based permissions protect
              sensitive operations, while directories standardize key values (countries, vessel and
              engine types, statuses) to keep search and matching accurate.
            </p>
          </Feature>
          <Screen
            src="/nextship/permissions.jpg"
            alt="Role permission matrix for owner, admin, manager, operator and accountant"
            className="mt-16 md:w-1/2"
          />
        </Section>

        {/* Impact */}
        <Section id="impact" tone="dark" eyebrow="Impact">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading bold="Product metrics" light="& hiring funnel" />
            <p className="mt-8 text-base leading-relaxed font-light md:text-lg">
              NextShip connects two sides of the maritime hiring marketplace: seafarers searching for
              contracts and shipowners looking for qualified crew. The product moves users through a
              clear funnel — from profile readiness to hiring decisions — and every stage is
              measured.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {impact.map((stat) => (
              <StatCard key={stat.label} {...stat} tone="light" />
            ))}
          </div>
          <p className="mt-6 text-sm font-light opacity-60">
            Figures as of my time on the project (2020–2024).
          </p>
        </Section>

        {/* Outcome */}
        <Section tone="white" eyebrow="Outcome">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading bold="A role-based ecosystem" light="for maritime hiring" />
            <p className={`${bodyText} mt-8`}>
              Over 4 years of iterative design, the platform grew from an MVP covering seafarer
              profiles and basic search into a full hiring ecosystem with three role-based accounts,
              a document vault, vacancy lifecycle management, and a monetization layer. Key design
              decisions — progressive profile completion, trust signals on candidate cards, and
              structured vacancy workflows — reduced onboarding friction and enabled shipowners to
              move from search to shortlist in a single session.
            </p>
          </div>
        </Section>

        {/* Reflection */}
        <Section tone="mint" eyebrow="What's next">
          <div className="max-w-3xl md:ml-[25%]">
            <Heading bold="If I continued" light="the work" />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {nextSteps.map((item) => (
              <article key={item.title} className="rounded-2xl border border-mint-deep bg-white p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed font-light">{item.text}</p>
              </article>
            ))}
          </div>
        </Section>
      </main>

      <footer className="bg-forest py-10 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-sm font-light md:flex-row md:items-center md:px-10">
          <p className="opacity-70">NextShip case study · 2020 – 2024</p>
          <a href={portfolioUrl} className="hover:underline">
            ← Back to portfolio
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
