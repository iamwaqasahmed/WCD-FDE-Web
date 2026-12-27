# T50 — Reliability, failover, and safe degradation

This topic is about **what still works when a site, a replica, or a partner fails**. The decision it trains is: failover, open the circuit, or degrade.

## 1. What this topic is, and the decision it trains

**Failover** moves new traffic to a healthy replica. A **circuit breaker** stops calling a failing partner. **Degrade** means deciding what still works. A partner timeout is not a site failure.

## 2. Why an FDE needs it

Clients run two sites, partners, and scarce approvals. In-flight work must survive the move.

## 3. Learning objectives

- Separate site failure, replica failure, and partner timeout.
- Keep in-flight approvals.
- Degrade safely.
- Write the degradation matrix.

## 4. Prerequisites

[T48 Deployment](T48-deployment-release.md), [T40 Events](T40-events-idempotency.md).

## 5. Mental model

New traffic goes to the healthy replica. The booking path does not wait out a partner timeout. Status may still be readable when booking is not.

## 6. Decision rules

1. Name replicas and sites.
2. Fail over new traffic.
3. Preserve in-flight approvals.
4. Open the breaker on a failing partner.
5. Publish what still works.

## 7. Foundations at working depth

Load balancing. RTO/RPO. Workflow store. Degradation matrix.

## 8. Worked example on a parallel case

Site A dies. New traffic moves to site B. Insurance partner timeouts open the breaker. Status reads continue.

## 9. Judgment under client constraints

A purchase that cannot arrive before the deadline loses to a rental that can. [T51](T51-cost-capacity.md).

## 10. Where this appears in an FDE engagement

Site drill day.

## 11. Failure modes

- Booking waits on a dead partner.
- In-flight approvals lost.
- Site failure confused with partner timeout.

## 12. Field checklist

- Replicas named.
- Failover tested.
- Breaker tested.
- Degradation matrix written.

## 13. Artifact or evidence

A failover note and degradation matrix.

## 14. Course lookup

Week 4 Day 04.

## 15. Review, transfer, and further reading

1. What still works when the model is down?
2. Why is a partner timeout not a site failure?

Transfer: write the degradation matrix for one service at work.

Further reading: Google SRE handling overload; circuit breaker pattern.

## 16. Instructor slide spine

1. Site, replica, partner.
2. Failover.
3. Circuit breaker.
4. Degrade safely.
5. In-flight work.
6. Failover note.
