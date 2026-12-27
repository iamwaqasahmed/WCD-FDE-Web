# T10 — Linux, networking, and the customer environment

This topic is about **the path a call actually takes inside a customer environment**. The decision it trains is: whether a named host can be reached, trusted, and answered in time from the place the work is allowed to run; what to refuse when a laptop, a tunnel, or a disabled check would make the path look healthy; and what evidence would change that decision.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A customer environment is the set of hosts, names, networks, identities, and operating rules the client already runs. Linux is the operating system most of those hosts, jump boxes, and containers still present to an engineer. Networking is the path a packet, a name lookup, and a trust check take before any application logic runs.

The decision this topic trains is operational. Given a hostname, a port, a caller, and a destination, can that caller complete the path the client has allowed, and can the result be treated as a fact about the environment the client will run? The practitioner names the caller, the name, the address, the route, the filter, the proxy, the trust store, and the wait, then proceeds, requests a change through the client's stage gate, or stops and works from evidence the client can already produce.

A URL that answers on a laptop is a fact about that laptop, that moment, and that network attachment. The same URL on a production host, behind a corporate proxy, or after a VPN session has dropped, is a different path.

The topic also trains a refusal. An engineer who cannot reach production still gathers the evidence the environment can yield. Borrowed sessions, disabled certificate checks, and unapproved paths stay refused. Production access is a privilege the client grants. Absence of that privilege is a constraint, and the constraint is part of the design.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client and leaves a system the client can run. That system sits on the client's hosts, uses the client's names, and crosses the client's filters. A proof that ran on a developer machine has not yet met those filters.

Most early integration failures look like application bugs. The process is up. The partner documentation shows a healthy endpoint. The call still fails. The missing fact is often earlier: the name resolved to a different address, the VPN carried only some destinations, a firewall dropped the packets, a proxy required a different trust store, or the wait expired before the partner answered.

Outcome ownership includes this path. A coordinator who cannot open the internal URL does not care that the process is listening. An on-call engineer who cannot tell a name failure from a timeout will restart the wrong component. "The environment is ready" is a claim until a call from the allowed caller has completed the allowed path.

Readers who arrive as analysts, architects, and product managers still need this floor. A Linux error, a DNS answer, a certificate warning, and a timeout are four different facts. When production login is absent, those readers still need to know which fact to ask an operator for.

Public descriptions of forward-deployed work treat the client's constraints as the job. Palantir's "Dev versus Delta" note describes one customer and many capabilities. The customer setting includes the network.

## 3. Learning objectives

After this topic you should be able to do the following.

- Separate a claim about "the network" from a fact about one caller, name, address, port, and wait.
- Read a Linux host at working depth: process identity, bind address, permissions, logs, laptop path versus server path.
- Explain private address space, and why the same private address on two sites names two hosts.
- Trace a name through the resolver, including split views, search suffixes, caches, and a hosts-file override.
- Distinguish a firewall drop, a refused connection, a proxy interception, and an application error.
- Explain a VPN as a granted path with routes, name servers, and a lifetime, including split tunnel.
- Explain TLS identity checks, trust stores, and an inspecting proxy.
- Name timeouts for lookup, connect, handshake, and read.
- Work without production access from staging, a jump host, or operator evidence, and refuse borrowed credentials.
- Produce a path note a later engineer can follow.

## 4. Prerequisites

This topic assumes [T05 — Terminal, Git, and unfamiliar code](T05-terminal-git.md). You should already be able to open a terminal, move between folders, read a file, and treat a repository as the record of what the team actually holds. You should already know that a command which sits with no prompt is still running, and that an error line is evidence.

Helpful neighbours, which this topic does not replace:

- [T08 — HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md) for the application conversation that rides on the path this topic describes.
- [T11 — Cloud, containers, and CI/CD](T11-cloud-containers-cicd.md) for packaged programs and cluster networking after the host path is understood.
- [T43 — Hybrid, private, and restricted environments](T43-hybrid-environments.md) for zone and residency once the packet path is clear.
- [T48 — Deployment, serving, and release](T48-deployment-release.md) for putting a named service onto that path.

Course words keep the meanings in the [glossary](glossary.md). A **claim** is their sentence. A **request** is what you will do next. A **fact** is a sentence you can point at. A **zone** is a place a system can run. A **stage gate** is a required approval.

## 5. Mental model

Hold nine objects on one path. Each answers a different question.

The **caller** starts the conversation. It has a user account, a host, a network attachment, and a trust store. A laptop on guest wireless is a different caller from a production service account on a private host.

The **name** is the string the application uses. Packets travel to addresses. The **resolver** turns a name into an address, using the hosts file, name servers, search suffixes, and caches.

The **address and port** identify a socket. A private address is meaningful only inside the network that assigned it. Loopback is reachable from the same host. A private interface is reachable from hosts that can route to it.

The **route** is the hop sequence. A VPN adds routes. A missing route produces a wait or an unreachable error. A present route still needs permission to pass.

The **filter** allows or drops traffic. Default deny is the usual enterprise posture. NIST SP 800-41 Revision 1 describes that posture. See https://csrc.nist.gov/pubs/sp/800/41/r1/final.

The **proxy** is an intermediary the caller is required, or configured, to use. A forward proxy speaks for clients. A reverse proxy speaks for servers. An inspecting proxy terminates TLS and opens a second session toward the destination.

The **trust check** is TLS. The caller verifies name, chain, and validity window. RFC 9846 is the current TLS 1.3 specification. See https://www.rfc-editor.org/info/rfc9846/. RFC 9110 requires an HTTPS client to verify that the service identity matches the URI origin. See https://httpwg.org/specs/rfc9110.html.

The **wait** is the timeout. Lookup, connect, handshake, and read each need a bound. Without a bound, a silent peer holds threads, sockets, and the user's attention.

The **evidence** is what you can point at: a resolver answer, a connect result, a certificate name, a proxy log, a firewall ticket, a timeout class, or an operator observation from a host you cannot log into.

```
caller → name → resolver → address:port → route → filter/proxy → TLS → application → wait
```

If any link is unnamed, a later "it works" sentence is a claim. Linux is the usual place this chain is observed: which process is listening, which user owns it, which environment it inherited, and which log line recorded the failure.

## 6. Decision rules

**Name the caller before you name the destination.** A successful call from a laptop on the VPN is a fact about that laptop and that VPN session. Repeat the call from the host that will run the service, or obtain that host's evidence from an operator.

**A name is a pointer. An address is a location. A certificate binds a name.** Record all three when a call fails. A hosts-file override, a split DNS view, and a certificate issued for a different name are three different defects.

**Private addresses stay inside the network that assigned them.** RFC 1918 reserves 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 for private use. See https://www.rfc-editor.org/info/rfc1918/. The same dotted number on two disconnected sites names two hosts.

**Default deny is the expected filter.** A new destination, port, or source needs a policy change through the client's stage gate. A temporary hole, a personal tunnel, or a colleague's open session is outside the design.

**A proxy is part of the path.** If the client requires a forward proxy, a bypassing call is a different path from production. If the proxy inspects TLS, the caller's trust store must include the proxy's issuing certificate, and that inclusion is a client decision.

**TLS verification stays on.** Hostname mismatch, unknown issuer, and expired certificate are stop conditions. RFC 9110 requires automated clients to treat a bad certificate as an error. A disabled check hides impersonation and an inspecting proxy the design has not named.

**A timeout is a fact about waiting.** Name whether the lookup, the connect, the handshake, or the read expired. Each class points at a different owner.

**A refused connection and a dropped connection are different facts.** A refusal usually means a host answered and the port was closed. A drop usually means a filter discarded the packets and the caller waited. Record which one you saw.

**Production access is granted, scoped, and logged.** Without a login, work from staging, a named jump host, operator-exported logs, and a written access request. Borrowed passwords, shared VPN profiles, and copied private keys are refused.

**The environment in force is the client's current rule.** Last year's wiki, a contractor's memory, and a home-network demo are claims until the current diagram, proxy setting, and a current call support them.

**Evidence that would change the decision** includes a resolver answer from the production caller, a firewall allow for that source and destination, a proxy log of the same URL, a matching certificate, a timeout at the named bound, and a stage-gate approval for any new path.

## 7. Foundations at working depth

This section is the working professional depth. Terms are defined on first use. Observations are named as questions. They are not a lab procedure, and they are not a scan of a customer network.

### 7.1 Linux as the customer host

Linux is a family of Unix-like operating systems. A **distribution** packages the kernel, userland tools, and a package manager. The engineer meets Linux as a remote host, a container, a jump box, and sometimes the laptop itself.

A **user account** is the identity a process runs as. **root** is the unrestricted account. Customer standards usually require a service account with the smallest rights that still let the process work. File **permissions** decide who may read, write, or execute a path. A world-readable credential file is already a leaked secret.

A **process** has an identifier, open sockets, and an **environment**: proxy settings, trust-store locations, and endpoints. Two processes on one host can see different environments. A shell that reaches a partner is weak evidence that the service account can.

A **listening socket** accepts connections. The **bind address** decides who can reach it. Loopback (`127.0.0.1` and `::1`) is the same host. A private interface is the local network. A loopback test has tested the process, and the remote path remains untested.

**systemd** manages services on most current servers. The **journal** is the usual log store. A log line is a store. Tokens and personal identifiers stay off the line. **SSH** is the usual remote login. A changed host key is a stop until an operator confirms a rebuild. SSH private keys are credentials.

A drifted clock, a full disk, or exhausted inodes can present as a network failure. Check the host before rewriting the application. Unfamiliar hosts often lack laptop tools. Read what is present, ask for the missing observation, and leave the host as found.

### 7.2 Addresses, ports, and a connection

An **IP address** identifies an interface. A host may hold several addresses. The address a name returns is the address the caller will try. A **port** selects a service on that address. HTTP commonly uses 80. HTTPS commonly uses 443. Other customer ports belong in the firewall request.

**TCP** is the reliable byte stream most application protocols use. A TCP **connect** establishes the stream. TLS usually runs next, then the application protocol. **UDP** carries DNS and some VPN encapsulations. A rule that allows TCP 443 and omits UDP 53 produces a name failure that looks like an application failure.

**localhost** is the caller's own host. **NAT** rewrites addresses at a boundary, so logs on two sides can disagree until someone names the translation. **ICMP** sits behind many ping checks. Many enterprise filters drop ICMP. Prefer a connect to the named port, from the named caller.

| Observation | Usual meaning |
| --- | --- |
| Name error | The resolver returned no address for that name from this caller. |
| Network unreachable | This caller has no route to that address. |
| Connection timed out | No handshake completed before the wait. Often a drop. |
| Connection refused | A host answered, and the port was closed or locally rejected. |
| TLS error | The TCP stream opened, and the trust check failed. |
| HTTP error | TLS completed, and the application returned a status. |
| Read timeout | The peer accepted the call and did not finish the answer in time. |

A proxy can turn a destination failure into HTTP 502 or 504. A dropped VPN can turn a private name into a public address that then fails TLS. Record the raw observation before you translate it into a story.

### 7.3 Private networks

A **private network** uses addresses that are meaningful inside one organization and are not routed on the public internet. RFC 1918 is the IPv4 allocation: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. IANA summarizes those ranges at https://www.iana.org/help/private-addresses.

A private address has no global meaning. Two sites can both use `10.20.30.40` and mean two different hosts. A laptop off the VPN may never see the private address the service actually uses.

**Site-to-site** connectivity joins two private networks. A missing route is a silent partition: each site is healthy, and the call between them fails. **Segmentation** divides an estate into areas with different trust. An FDE laptop on the user network reaches a server only when a rule says so.

**Egress** is traffic leaving. Many clients allow outbound HTTPS through a proxy and deny direct outbound TCP. A container that ignores the proxy fails even when a browser on the same laptop succeeds. **Ingress** is traffic entering. Production services usually accept ingress only from named sources. Publishing a private service on a public address for a demo is a stage gate.

A private address says where a packet can travel. A **zone**, in this course, says where a field may be stored and processed. T43 carries the zone map. This topic carries the packet path.

### 7.4 DNS

The **Domain Name System** maps names to records. RFC 1034 and RFC 1035 describe the architecture and the protocol. See https://www.rfc-editor.org/info/rfc1035/. A **resolver** returns the records the application asked for. An **A** record maps a name to IPv4. An **AAAA** record maps a name to IPv6. A **CNAME** maps a name to another name.

The caller usually consults a hosts file, a stub resolver, and name servers. On Linux the hosts file is `/etc/hosts`. A leftover demo line can send a production name to a laptop address. Search **suffixes** let `status` become `status.example.internal`. A different suffix list queries a different name.

**Split-horizon DNS** returns different answers to different callers. A VPN client that still uses the laptop's public resolver misses the internal view. After the tunnel drops, the client may keep asking name servers it can no longer reach.

**TTL** is how long a resolver may cache an answer. After a cutover, some callers keep the old address until the TTL expires.

**NXDOMAIN** means the name does not exist in the view that answered. **SERVFAIL** means the name server could not complete the lookup. A lookup timeout means the name server did not answer in time.

DNS can travel over UDP, TCP, and sometimes HTTPS. A network that allows only TCP 443 can still break ordinary DNS. Record the name, the resolver, the answer, and the time.

### 7.5 Firewalls

A **firewall** controls traffic between networks or hosts with different security postures. NIST SP 800-41 Revision 1 recommends a policy for inbound and outbound traffic, and recommends that traffic not expressly permitted be blocked. See https://csrc.nist.gov/pubs/sp/800/41/r1/final.

A **network firewall** sits between networks. A **host firewall** filters packets on the Linux host. A cloud security group is the same idea in a provider control plane. An open host port with a closed network filter produces a local listen and a remote timeout.

A rule usually names source, destination, protocol, and port. **Stateful** inspection permits return packets of an allowed connection. Stateless filters need both directions written down. Partner interconnects often fail because the return path was never requested.

**Default deny** means a new integration is a request: source, destination, port, protocol, direction, owner, and an expiry if the client uses temporary rules.

A drop log turns a timeout into a fact. Some filters drop without logging. Ask early. Without login, ask the operator for listen state and host-filter decision. Discovery of the allowed path uses the client's diagrams, tickets, and operator observations.

### 7.6 Proxies

A **proxy** is an intermediary that receives a client's request and acts toward a destination. Clients use proxies to authenticate users, log destinations, enforce allow-lists, and inspect content.

A **forward proxy** is configured on the client. Browsers, language runtimes, and command-line tools each have their own configuration. `HTTP_PROXY`, `HTTPS_PROXY`, and `NO_PROXY` are a common Linux convention. A service that ignores those variables bypasses the proxy. `NO_PROXY` lists destinations that skip the proxy. A missing internal suffix sends an internal call through an external proxy that cannot see the private address.

A **reverse proxy** sits in front of servers. Clients speak to the proxy's name. The certificate the client sees is the proxy's certificate. Health checks that call the backend directly skip the path users take.

**HTTP CONNECT** asks a proxy to open a tunnel to a host and port. RFC 9110 describes CONNECT as blind forwarding of bytes after success, often carrying TLS end to end. See https://httpwg.org/specs/rfc9110.html. An unauthenticated CONNECT fails before the destination is contacted.

An **inspecting proxy** terminates the client's TLS session, presents an internal certificate, and opens a second session to the destination. The caller's trust store must include that authority. A runtime with its own trust store fails even when the browser succeeds. Install the approved authority. Verification stays on.

Proxies also impose idle cuts. Ask four questions on arrival: is a forward proxy required, which destinations skip it, does it inspect TLS, and which trust store does this runtime read?

### 7.7 VPN

A **VPN**, virtual private network, builds a protected path over an existing network, usually the public internet. NIST SP 800-77 Revision 1 describes IPsec VPNs. See https://csrc.nist.gov/pubs/sp/800/77/r1/final. NIST SP 800-113 describes SSL VPNs. See https://csrc.nist.gov/pubs/sp/800/113/final. The product name matters less than the path the tunnel installs.

A **remote-access VPN** joins a laptop to the corporate network and usually installs an address, routes, and name servers. Until that session is up, internal names and private addresses are unreachable. After the session drops, some clients leave stale routes. A **site-to-site VPN** joins two networks. An FDE often depends on it when a partner system sits on the partner's private network.

**Full tunnel** sends the laptop's traffic through the corporate network. **Split tunnel** sends only named corporate prefixes through the tunnel, which changes DNS and egress. A proxy that exists only on the corporate path then applies to one call and not the other.

VPN sessions expire. Production services should run on a host whose path does not depend on a person's tunnel. A VPN grants a path. Login and destination allow-lists remain separate grants. "I am on the VPN" is a claim about attachment. Use the profile issued to that person. Shared profiles and saved passwords in chat are credential incidents.

### 7.8 TLS

**TLS**, Transport Layer Security, protects a connection against eavesdropping, tampering, and forgery. RFC 9846 specifies TLS 1.3. See https://www.rfc-editor.org/info/rfc9846/. NIST SP 800-52 Revision 2 is the 2019 guideline. See https://csrc.nist.gov/pubs/sp/800/52/r2/final. NIST announced in November 2026 that it will revise that guideline. The client's cryptographic standard is the rule in force.

A handshake agrees algorithms, presents certificates, and establishes keys. **SNI** lets the client name the host during the handshake, so one address can serve many certificates.

**Chain.** The certificate must chain to a trust anchor the caller holds. Internal sites often chain to an enterprise authority that containers lack. An inspecting proxy inserts its own chain.

**Name.** The certificate must match the name the caller asked for. RFC 9110 requires HTTPS clients to verify service identity against the URI origin. RFC 9525 carries the current rules. A certificate for `status.example.internal` matches neither an IP address nor a different hostname on the same address.

**Time.** The certificate must sit inside its validity window. An expired certificate and a skewed clock produce similar errors.

**Mutual TLS** adds a client certificate. The private key is a credential scoped to the allowed environment. If a reverse proxy terminates TLS, the design names the hop from proxy to backend. A browser certificate warning is a stop. Record name, issuer, and dates.

### 7.9 Timeouts

A **timeout** is a duration: how long this wait may last. A **deadline** is a point in time past which the original caller will not wait. Google SRE writing asks each stage to bound its wait and to pass remaining time onward. See https://sre.google/sre-book/addressing-cascading-failures/. Nygard's *Release It!* treats timeouts at integration points as a requirement of a stable system.

| Wait | What it bounds | A long value hides |
| --- | --- | --- |
| Resolver timeout | Name lookup | A dead internal name server, or a VPN that dropped DNS |
| Connect timeout | TCP handshake | A firewall drop, or a missing route |
| Handshake timeout | TLS | A peer that accepts TCP and then stalls |
| Read timeout | Application answer | A partner that accepted the call and then hung |
| Idle timeout | Silence on an open session | A proxy or balancer that cuts a quiet stream |

A missing timeout is an unbounded wait. Threads, connections, and user sessions accumulate. Name the bound from measured latency on the allowed path, the proxy's idle cut, and the user's wait. A timeout far longer than the caller's deadline spends capacity on a reply nobody will read.

Retries after a timeout are a separate decision. A timed-out read may already have been processed. A write retried without an idempotency key can create two effects. Record the timeout class before anyone retries. Record the bound you used. Timeouts also appear on VPN, SSH, and proxy sessions. Overnight work belongs on a host whose path does not depend on a person's tunnel.

### 7.10 Working without production access

Many engagements begin with no production login. Some never grant a shell on production hosts. The work still proceeds.

**Staging** proves integration on a network the client has opened. The evidence grows stronger when staging shares production's proxy class, private DNS view, and TLS authorities. It remains evidence about staging.

A **jump host**, or bastion, is a hardened entry the client allows. The engineer logs in with a personal credential and reaches only the destinations that host may reach. The jump host is a caller.

**Operator-mediated evidence** is the usual substitute for a login. Ask for the exact observation: resolver answer, listen state, host-filter decision, connect result, certificate names and dates, proxy log, application log for a request identifier. Record time and host.

Read-only consoles are narrower production access. Use them inside the grant. Secrets and personal data stay out of notes, prompts, and chat.

A synthetic check from an allowed host can show whether the path is up. A TCP-only check answers a smaller question than a check that completes TLS and reads a health body.

Refuse a colleague's password, VPN profile, or private key; a production extract on a laptop; a disabled TLS check; a hosts-file override presented as a fix; a temporary public exposure of a private service; an unauthorized packet capture; a production-reachable claim based only on a laptop demo.

The access request names person, host or console, rights, duration, data classes, and owner. Least privilege is the default. Ask for a shell when a narrower observation cannot answer the question.

Keep proxy variables, trust-store location, timeouts, and bind addresses as configuration, with secrets out of the image. See https://12factor.net/config.

### 7.11 A diagnostic order

When a call fails, walk the chain in order. Stop at the first broken link. Leave application code unchanged while the name still fails.

1. Write the caller: host, user, attachment, VPN state, proxy settings, trust store.
2. Write the destination as the application used it: scheme, name, port, path.
3. Ask what this caller resolved, and from which resolver.
4. Ask whether this caller has a route to that address.
5. Ask whether a connect completes, and with which result class.
6. Ask whether TLS completes, and which name and issuer were presented.
7. Ask whether a proxy is on the path, and what the proxy logged.
8. Ask whether the application answered before the named wait.
9. Only then read application logs and partner contracts.

Prefer an observation from the production caller. When that observation is unavailable, record the substitute caller and the remaining uncertainty.

## 8. Worked example on a parallel case

The facts below are invented for this parallel case. They are not facts about any real port, carrier, or public body.

**Rimal Freight** is a fictional logistics operator with a coastal yard and an inland depot. A control tower answers coordinator questions about container status: gated in, hold in force, and last scan. The system of record for a scan is the yard operating system at each site. A partner, **BerthLink**, publishes vessel ETA messages. Coordinators sit on the corporate user network. The status service is intended to run on a private application host. The skill is the same skill a later engagement will need: reach the allowed host, trust the allowed name, wait a named time, and work when production login is absent.

On Monday the engagement laptop opens a public documentation site. The coordinator URL `https://status.rimal.internal` fails in the browser. The sponsor says the network is fine because email works. That sentence is a claim.

The engineer writes the caller. The laptop is on guest wireless. The VPN client is installed and disconnected. Guest wireless uses a public resolver. The request is to connect the VPN profile issued to this engineer, then repeat the lookup.

After the VPN connects, the browser still fails. The resolver now returns a private address in `10.40.0.0/16`, Rimal's invented application range. The connect to port 443 times out. A colleague on the office user network can open the URL. The firewall policy in force allows the user network to the application host on 443 and does not yet allow the VPN pool. The fact is the timeout from the VPN source, beside a successful call from the user network. The request is a firewall change through the stage gate, naming source pool, destination host, TCP 443, and the business owner. A colleague's offer to leave a session open is refused.

On Tuesday the ticket is approved. TCP completes. The browser shows a certificate warning. The presented certificate is issued by `Rimal-Inspect-CA` for `status.rimal.internal`. The corporate laptop image trusts that authority. The language runtime used for a small status client ships its own trust store and does not. Browser and runtime are two callers. The request is to install the enterprise authority into the runtime trust store by the method the security team documents. A flag that disables verification is refused.

On Wednesday TLS completes. The status call then fails after a wait. The laptop log shows a read timeout. From the laptop, BerthLink's public hostname resolves and the connect succeeds. An operator reports a different fact: from the application host, BerthLink is reached through a partner interconnect and a private name, and that interconnect has been dropping packets since a weekend change. The laptop path to BerthLink's public name is a path production will not use. The request is to obtain the application host's connect result through the operator, and to keep the coordinator sentence honest: status that depends on ETA waits, and the last confirmed scan remains visible with its clock.

On Thursday the team still has no production shell. Staging uses the same internal DNS suffix and inspecting proxy class, and a recorded BerthLink fixture in place of the interconnect. The engineer proves the status service on staging: private name, enterprise TLS, proxy variables honoured, named read timeout, fixture when BerthLink is silent. Production proof waits for an operator-run check from the application host, plus a coordinator on the user network.

The path note names the production caller, the coordinator URL, the laptop as a development caller, the partner interconnect, the named timeout, and the substitute callers. Refused shortcuts are listed. Email used a different path from the status URL. Each link on the status path had to be shown.

## 9. Judgment under client constraints

Clients compress the request. "Hit the API from your laptop." "Open a hole for this week." "Turn off the certificate check so we can demo." Each sentence is a wish. The constraint that binds is the path the client has allowed, the credentials the client has issued, and the stage gate that changes either one.

Time pressure is real. A Friday demo tempts a public exposure of a private host, a shared VPN profile, or a disabled trust check. Sequence the work: prove the allowed path on staging, file access and firewall requests early, and keep the demo on a caller the client accepts.

Convenience is the second pressure. The browser already trusts the inspecting authority. The runtime does not. Configure the runtime.

A partner's public test URL can unblock a laptop. Production may be required to use a private interconnect. Ask which path is in force.

Absence of production access can stall a week. Staging, jump hosts, and operator observations keep the week honest. A staging result stays marked as staging.

A hotel network may reach a public model and fail to reach an internal register. Prove the design on the production class of path, or record the substitute caller.

Refuse "the environment is ready" when only a laptop has called. Refuse "DNS is fine" when the production caller has not been asked. Refuse optional TLS verification. Refuse a timeout story with no bound. Refuse a firewall request that says "any source, any port."

When the client is a public body, published cloud pages may form background. They are not legal advice. The document in force is the one the client has issued for this environment.

## 10. Where this appears in an FDE engagement

This topic appears whenever a proof leaves the laptop and whenever an integration depends on a name the client owns.

On arrival, ask how people attach: managed laptop, VPN, jump host, on-site network. That answer decides which caller can produce the first facts. An access request that asks only for a repository and forgets the VPN profile will stall the first integration.

During discovery, "the screen hangs" may be a read timeout, a proxy cut, or a partner wait. Watch which URL the desk actually opens, and whether that URL is an internal name.

During integration, every partner endpoint needs a path: name, address class, port, proxy or interconnect, TLS identity, and timeout. A contract that lists a URL has named the application conversation. The network path is a separate fact.

During deploy, the service must listen where allowed callers can reach it, present a certificate those callers can verify, and read proxy and trust configuration. A loopback-only bind passes a same-host check and fails a coordinator check.

During operate, on-call needs the path note: which caller to test from, which log shows a drop, which timeout is expected, and which stage gate owns a new destination. During handover, the client must renew a certificate, extend a firewall rule, and rotate a VPN profile without the original engineer.

Al-Waha Health Cluster is the running rehearsal in this program. This topic does not answer Al-Waha questions, does not interpret that day's files, and does not supply lab steps. When a course morning needs this floor, open the day's lecture first, then the day's student copy. Use this topic for the transferable decision: name the caller, walk the path, keep TLS verification on, bound the wait, and work from granted evidence when production login is absent.

Later topics take over where this floor stops. T11 packages the process. T43 places the process in a zone. T48 releases a named service. T50 treats a partner timeout as a reliability event. T52 writes the night runbook. T53 treats the path as part of the attack surface. If the packet, the name, or the trust check fails, the later controls never run.

## 11. Failure modes

These modes are generic. A later client will punish the same habits.

**The laptop is treated as production.** The production caller, resolver, and proxy were never named.

**"The network" is treated as one object.** Email works. The status URL fails. The two paths were never separated.

**A private address is treated as a global name.** The same dotted number is copied from one site onto another site's host.

**A short hostname is treated as unambiguous.** Search suffixes differ across laptop, jump host, and container.

**A hosts-file demo line is left in place.** The laptop keeps calling yesterday's address after DNS has moved.

**Ping is treated as the service check.** ICMP is dropped, or ICMP succeeds while the application port is filtered.

**A timeout is reported as a crash.** The wait was never named.

**A proxy is ignored.** The browser inherited proxy settings. The service process did not.

**TLS verification is disabled to clear an error.** Impersonation and a wrong trust store both become invisible.

**An inspecting proxy is diagnosed as a broken partner.** The runtime lacks the enterprise authority.

**VPN attachment is treated as authorization.** The tunnel is up. The firewall still denies the destination.

**Split tunnel is forgotten.** Internal names go to a public resolver.

**Production data is pulled to the laptop because login was slow.** A new store appears outside the zone and the grant.

**Borrowed credentials remain in chat.** The access log no longer names the person who acted.

**A staging success is written as a production fact.** The note omits the substitute caller.

**Application code is changed while the name still fails.** The resolver was returning the wrong view.

**A firewall request is unbounded.** "Allow the vendor" becomes a wide rule.

**Certificate expiry is discovered by an outage.** No owner and no renewal rehearsal.

**The path note lives in one engineer's memory.** The next person cannot repeat the call.

## 12. Field checklist

Use this list on a client path. It is a professional habit. It is not a course lab procedure.

- Name the caller: host, account, attachment, VPN state, proxy, trust store.
- Name the destination as the application uses it: scheme, hostname, port, path.
- Record the resolver answer from that caller, including the time.
- Confirm the address class: private, public, loopback, or translated.
- Confirm a route exists from that caller to that address.
- Record the connect result class: refused, timed out, unreachable, or completed.
- Confirm TLS: chain, name, dates, and whether an inspecting proxy is on the path.
- Keep certificate verification on. Record warnings. Stop on mismatch.
- Confirm whether a forward proxy is required, and whether this runtime honours it.
- Name each timeout: lookup, connect, handshake, read, idle.
- Treat staging, jump-host, and operator observations as named substitute callers.
- Request production access as a scoped grant. Refuse borrowed credentials.
- File firewall and proxy changes through the stage gate, with source, destination, port, and owner.
- Keep secrets, personal data, and packet captures inside the grant.
- Write the path note so a stranger can repeat the successful call from the allowed caller.
- Recheck the path after a VPN change, a certificate renewal, a DNS cutover, or a proxy policy change.

## 13. Artifact or evidence

The written piece this topic asks you to produce is a **path note**. A later engineer, or an operator, must be able to repeat the call and to see what was refused.

**Caller.** Host, account, attachment, VPN, proxy, trust store. Name any substitute caller.

**Destination.** Scheme, name, port, environment. Record the address returned at observation time.

**Path.** Route class, filters, proxies, ticket identifiers. Secrets stay out.

**Trust.** Certificate names, issuer class, verification result. Private keys stay in the client's store.

**Waits.** Designed timeout values, and the timeout class observed on failure.

**Evidence.** Resolver answers, connect results, operator observations, times. Claims stay marked.

**Access.** What was granted, what is waiting, and what was refused.

**Known limits.** Staging versus production, partner fixture versus live interconnect, any path that still depends on a person's VPN session.

The note closes with the caller, the name, the trust result, and the wait.

A second artifact is the **access and path request**: source, destination, port, protocol, duration, data class, and owner. That request is how a new path enters the stage gate.

## 14. Course lookup

Open this topic when a morning depends on the customer environment: names, private addresses, filters, proxies, TLS, waits, or missing production login.

The primary lookup is **Week 2 Day 04**, when the engagement moves a service onto the client's private cloud and the path, the caller, and the operating evidence start to matter as much as the process. Read that day's lecture before the lab. This topic does not carry that day's procedure, files, or answers.

Also useful nearby:

- Week 2 Day 01, when sign-in and HTTP clients first leave a purely local proof. Pair with T08.
- Week 2 Day 02, when feeds and partner systems arrive on paths the client already runs.
- Week 4 Day 02, when operators reconstruct an incident from logs that sit on particular hosts and stores.
- Week 4 Day 04, when a partner timeout must be distinguished from a site failure. Pair with T50.

Before Day 1, readers who need the terminal floor should open T05. Readers who need cloud vocabulary should open P04. Hybrid zone questions belong to T43 after the packet path is clear.

## 15. Review, transfer, and further reading

### Review

1. Why is a successful laptop call a fact about that laptop, and which further caller must be named before the result is a production fact?
2. When a hostname call fails, which three items should be recorded together?
3. Why can `10.40.12.8` on two sites name two different hosts?
4. What does split-horizon DNS change for a VPN caller versus a public-internet caller?
5. How do connection refused and connection timed out usually differ?
6. What does a forward proxy require from a language runtime that a managed browser may already have?
7. Why does an inspecting proxy cause a TLS error in a runtime with its own trust store?
8. Which three TLS checks fail most often: chain, name, and what third check?
9. Name four waits an integration should bound.
10. A VPN session is up. Which further facts still decide whether an internal HTTPS name can succeed?
11. Production login is absent. Name three evidence sources that can still move the work, and one shortcut you refuse.
12. Which sentence is a claim, and which can become a fact: "the network is fine"; "from the application host, the resolver returned this private address at this time"?
13. Why is a staging success incomplete evidence for a production partner interconnect?
14. What belongs in a firewall request besides the word "allow"?

### Transfer prompt

Think of an internal URL your own organization already uses. Copy no secrets, no personal data, and no internal diagrams into a shared note. Which caller do you use when you open it: office network, VPN, or a jump host? Does the name resolve differently off that attachment? Does a runtime on your machine use the same proxy and trust store as the browser? Who can approve a new destination? If you had no production login tomorrow, which operator observation would you request first? What timeout does the client use today, and who chose it?

### Further reading

Public sources are summarized here. Course laws in this rehearsal are fictional. Nothing in this topic is legal advice. The client's standard in force wins.

- RFC 1918 and IANA private-use addresses. https://www.rfc-editor.org/info/rfc1918/ https://www.iana.org/help/private-addresses
- RFC 1034 and RFC 1035, DNS. https://www.rfc-editor.org/info/rfc1034/ https://www.rfc-editor.org/info/rfc1035/
- RFC 9846, TLS 1.3. https://www.rfc-editor.org/info/rfc9846/
- RFC 9110, HTTP semantics, CONNECT, and HTTPS certificate verification. https://httpwg.org/specs/rfc9110.html
- RFC 9525, TLS service identity. https://www.rfc-editor.org/info/rfc9525/
- NIST SP 800-41 Revision 1, firewalls. https://csrc.nist.gov/pubs/sp/800/41/r1/final
- NIST SP 800-52 Revision 2, TLS, with the November 2026 revision notice. https://csrc.nist.gov/pubs/sp/800/52/r2/final https://csrc.nist.gov/news/2026/nist-will-revise-tls-guidelines
- NIST SP 800-77 Revision 1 and SP 800-113, VPNs. https://csrc.nist.gov/pubs/sp/800/77/r1/final https://csrc.nist.gov/pubs/sp/800/113/final
- Google SRE, cascading failures. https://sre.google/sre-book/addressing-cascading-failures/
- Twelve-Factor config. https://12factor.net/config
- Palantir, "Dev versus Delta." https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87

Read the Linux manual for the host in front of you: service manager, resolver, and host firewall.

## 16. Instructor slide spine

Keep slides lean. One idea each. The topic remains the after-class reference. Do not paste the topic onto the slides. Do not walk a course lab.

1. **The decision.** Can this caller complete this path, and what evidence would change the answer?
2. **The chain.** Caller, name, resolver, address and port, route, filter or proxy, TLS, application, wait.
3. **Name the caller.** Laptop, VPN, jump host, and production process are four callers.
4. **Linux floor.** Account, bind address, environment, logs, clock, disk. Localhost is the same host.
5. **Private addresses.** RFC 1918 numbers stay inside the network that assigned them.
6. **DNS.** The application speaks names. Record resolver, answer, and time. Split views and caches move.
7. **Filters.** Default deny. Refused versus timed out. Firewall requests name source, destination, port, owner.
8. **Proxies.** Forward, reverse, CONNECT, inspecting TLS. Runtimes have their own trust stores.
9. **VPN.** A granted path with routes, name servers, and a lifetime. Attachment is not authorization.
10. **TLS.** Chain, name, time. Verification stays on. RFC 9846 and the client standard in force.
11. **Timeouts.** Lookup, connect, handshake, read, idle. Record the class before anyone retries.
12. **No production login.** Staging, jump host, operator evidence, scoped request. Refuse borrowed credentials.
13. **Rimal Freight, one slide.** Guest wireless, VPN pool, inspecting CA, partner interconnect, staging as a substitute caller.
14. **Path note.** Caller, destination, path, trust, waits, evidence, access, known limits. "Network OK" is not a close.
