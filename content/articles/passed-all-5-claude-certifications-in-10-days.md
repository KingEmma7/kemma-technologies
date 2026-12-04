Between 25 November and 4 December 2026, I sat and passed all five official Anthropic Claude certifications. Ten days, five exams, five badges.

I'm sharing the full story because I got a lot of value out of the process, and I think other builders and teams can too. This post covers what each exam tests, why it matters, how I prepared, the resources I used, and what I can now do for teams and clients at Kemma Technologies.

None of this would have happened without the Andela and Anthropic partnership. More on that at the end.

## The five exams, and why each one matters

All five are scenario-based. You get a situation, some evidence, and several answers that all sound reasonable.

<PullQuote>Your job is to pick the one that fixes the root cause in a way that fits the problem. That style of thinking is the real skill being tested, and it's the same thing clients pay for.</PullQuote>

**1. Claude Certified Developer - Foundations (CCDV-F), 25 Nov.**
This is the builder's entry point. It covers calling the Claude API, building agents and tool use, prompt and context engineering, evaluation, security, and keeping cost and tokens under control. If you ship anything on Claude, this one gives you the shared vocabulary.

**2. Claude Certified Architect - Foundations (CCAR-F), 28 Nov.**
This one is about designing with Claude. The five domains are agentic architecture and orchestration (the biggest at 27%), Claude Code configuration and workflows, prompt engineering and structured output, tool design and MCP, and context management and reliability. The exam draws four scenarios from a published bank of six, such as a support agent, a multi-agent research system, and Claude Code in CI.

**3. Claude Certified Associate - Foundations (CCAO-F), 1 Dec.**
The non-technical track, and the one I'd push every team lead to take. It covers output evaluation and validation, workflow design, responsible use and governance, prompting, and picking the right model and capability for the job. It's about judgment: when to trust the output, when a human has to check it, and how to protect data.

**4. Claude Certified Developer - Professional (CCDV-P), 3 Dec.**
This is where Claude meets production. Eight domains, led by production integration and reliability (20%) and advanced agent architecture (17%), then observability, evaluation engineering, runtime guardrails, incident response, agent fleet operations, and cost and latency at scale. Think rate limits, retries, tracing, drift, and what to do at 3 AM when the agent loops.

**5. Claude Certified Architect - Professional (CCAR-P), 4 Dec.**
The top of the ladder. Seven domains covering integration, solution design, evaluation, governance, stakeholder communication, models and context, and developer productivity. It tests whether you can design a Claude solution, defend it to stakeholders, govern it, and roll it out across a team.

All five use a 1,000 point scale with a pass mark of 720, and each runs about two hours.

## How the 10 days actually worked

Let me be clear about one thing. The 10 days were the exam window. The learning started earlier.

I came in through the Andela Anthropic Certification Drive, which kicked off in early November with onboarding and check-in sessions. From about 10 November I worked through Anthropic's Partner Academy courses on Skilljar. By the time I booked the first exam, I'd already covered the Developer path, including AI Capabilities and Limitations, AI Fluency for Builders, and Claude Platform and Model Foundations, plus the CCDV-F prep course.

Then I stacked the exams, with a gap of one to three days between them:

- 25 Nov: CCDV-F
- 28 Nov: CCAR-F
- 1 Dec: CCAO-F
- 3 Dec: CCDV-P
- 4 Dec: CCAR-P

The order mattered. CCDV-F and CCAR-F are assumed knowledge for the Professional exams, so by the time I reached CCDV-P and CCAR-P, I wasn't learning agents and tool use from scratch. I was learning how to run them in production and how to govern them.

## My study method

For each exam I followed the same loop:

1. **Read the official exam guide first.** Anthropic publishes the domains, weights, and task statements, plus sample questions. I used those to rank what to study by weight and by how likely it was to be a gap for me.
2. **Take the official course for that track.** The Skilljar courses are the closest thing to the source material.
3. **Make a one-page cram sheet.** For each exam I wrote down the decision rules for each domain. For example, for CCDV-P: classify the failure before you retry, and <Accent>put deterministic controls outside the model instead of relying on prompt rules.</Accent>
4. **Practice one question at a time.** I answered before seeing the explanation, then read why the right answer won and why each wrong one lost. I used an AI study coach to run this, with a rule of no repeated questions and a log of every answer, so I could see my weak objectives instead of guessing.
5. **Rest between exams.** A tired brain falls for the plausible distractor, so I kept my study sessions short and my sleep intact.

One pattern that helped across all five: the wrong answers usually fall into the same families. <Accent>Prompt-only rules where a hook or code check is needed.</Accent> Logging where prevention is needed. A bigger model where the root cause is elsewhere. More retries where the failure type needs a different response. Once you spot those, you answer faster and with more confidence.

## The resources I used

Everything below is something I opened while preparing. Stick to original practice material and official content. Leaked or recalled exam questions break the exam policy and can get a certification revoked.

**Official Anthropic material**

- Anthropic Partner Academy on Skilljar: [https://anthropic-partners.skilljar.com/](https://anthropic-partners.skilljar.com/)
  - Claude Developer path: [https://anthropic-partners.skilljar.com/path/claude-developer](https://anthropic-partners.skilljar.com/path/claude-developer)
  - Claude Architect path (Claude Code 101, Claude Platform 101, Introduction to Model Context Protocol, Introduction to subagents, Product Foundations): [https://anthropic-partners.skilljar.com/path/claude-architect](https://anthropic-partners.skilljar.com/path/claude-architect)
  - Claude Certified Developer - Foundations prep course: [https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations)
- Claude Academy tutorial, "Tokens: why some inputs cost more than others": [https://academy.claude.com/tutorials/tokens-and-embeddings](https://academy.claude.com/tutorials/tokens-and-embeddings)
- Official exam guides and sample questions for each certification, which are linked from the Partner Academy exam pages.

**Practice tests and question banks (all original questions, no recalled content)**

- Udemy, "Claude Certified Developer-Foundations (CCDV-F) - 6 Exams": [https://www.udemy.com/course/ccdv-f-6-exams/](https://www.udemy.com/course/ccdv-f-6-exams/)
- CertSafari, Anthropic practice questions and lessons: [https://www.certsafari.com/anthropic](https://www.certsafari.com/anthropic)
- AI Certificates, free practice exams with explained answers: [https://aicertificates.study/](https://aicertificates.study/)
- Claude Architects, mock exams: [https://claudearchitects.org/mockexams](https://claudearchitects.org/mockexams)
- Timo Labs, Claude practice exams: [https://www.timolabs.dev/mock-exams](https://www.timolabs.dev/mock-exams)
- OpsAgents Cert Trainer, independent study tool: [https://architect.opsagents.agency/](https://architect.opsagents.agency/)
- SzymonPaluch.com, Claude certification practice exams: [https://szymonpaluch.com/claude-certification-practice-exams](https://szymonpaluch.com/claude-certification-practice-exams)

**Video walkthroughs on YouTube**

- CCDV-F domain-by-domain series (25 parts): [https://www.youtube.com/watch?v=I3exdE1JUcw](https://www.youtube.com/watch?v=I3exdE1JUcw)
- CCDV-F practice exam walkthrough: [https://www.youtube.com/watch?v=CV7UjNDSXlU](https://www.youtube.com/watch?v=CV7UjNDSXlU)
- CCDV-P study guide: [https://www.youtube.com/watch?v=mC4UuKxmdYQ](https://www.youtube.com/watch?v=mC4UuKxmdYQ)
- CCAR-P overview, "Everything You Need to Pass": [https://www.youtube.com/watch?v=5E4vdG9zKzg](https://www.youtube.com/watch?v=5E4vdG9zKzg)
- CCAR-P course series: [https://www.youtube.com/watch?v=HpGqPkai75A](https://www.youtube.com/watch?v=HpGqPkai75A)
- "One Night On Call," a CCDV-P production-incident video course (chapter 1): [https://www.youtube.com/watch?v=GNCQObpM0As](https://www.youtube.com/watch?v=GNCQObpM0As)

A quick note on the third-party sites: they're independent and not affiliated with Anthropic, so treat them as extra reps, and check anything surprising against the official guide.

## What I can now do for teams and clients

<PullQuote>The badges are nice. The skills are what I care about.</PullQuote>

Here's what I can bring to a project at Kemma Technologies:

- **Design and ship production Claude agents and integrations.** Right-sized architecture, solid tool design and MCP, proper error handling, and structured outputs that hold up.
- **Set up Claude Code for a team.** Shared project configuration, hooks, and CI workflows, so the whole team gets the same standards instead of one person's setup.
- **Add evals and guardrails.** <Accent>Quality checks that gate releases, runtime controls that sit outside the prompt,</Accent> and least-privilege access.
- **Keep costs and latency under control.** Caching, model routing, and token telemetry, so the bill and the response time stay predictable.
- **Help non-technical teams adopt Claude well.** Prompting habits, review rules, data protection, and workflow design that people will actually follow.
- **Explain it to stakeholders.** Clear architecture decisions, trade-offs, and a rollout plan leadership can sign off on.

## Tips if you're planning your own run

1. **Read the exam guide before anything else.** The weights tell you where your hours should go.
2. **Take the foundations exams first.** They're assumed knowledge for the Professional ones.
3. **Ask for the per-domain score report right after each exam.** It shows exactly where you were thin. In my case, cost and caching, Claude Code team configuration, and lifecycle and observability came up more than once. I'm going back to those, and they're a good place to focus before any renewal.
4. **Practice with explanations, not just scores.** The wrong-answer reasoning is where the learning is.
5. **Look for the root cause.** <Accent>In nearly every scenario, the best answer is the proportionate fix that removes the cause shown in the evidence.</Accent>
6. **Space your exams with a rest day when you can, and protect your sleep.**
7. **Skip the shortcuts.** Dumps and recalled questions risk your credential, and they don't build the skill you'll need on the job.
8. **Check eligibility early.** These exams are taken through the Claude Partner Network, so find out how you can register before you plan dates.

## Thank you, Andela and Anthropic

A big thank you to Andela and Anthropic for the partnership that made this possible. The certification drive, the community, the Partner Academy, and the exam access gave me the structure and the push to do this. This achievement is sponsored by the Andela and Anthropic partnership, and I'm grateful for it.

You can see and verify all five badges on my Credly profile: [https://www.credly.com/users/emmanuel-mawulolo-tagbor.85a4f884](https://www.credly.com/users/emmanuel-mawulolo-tagbor.85a4f884)

## Work with Kemma Technologies

If your team is building on Claude, rolling out Claude Code, or figuring out where AI fits in your workflows, we'd love to talk. [Reach out to Kemma Technologies](/contact) for a quick conversation about what you're trying to ship.