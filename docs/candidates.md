# Candidates — 3 A.M. Outage Status Page: One Calm Line

Gate: a single status-page line, 1–140 characters, calm, funny, sharp, and steadying at 3 A.M.

## Candidates

1. We're down, we're awake, and the coffee is already made — we're on it and we'll update every 15 minutes.
2. Prod took a nap it wasn't scheduled for. Engineers are awake, logs are open, next update in 15 minutes.
3. Production is napping. We're not. Engineers are tracing it now — next calm update in 15 minutes.
4. Something broke, nobody's panicking, and the on-call engineer is already in the logs with coffee in hand.
5. Down for maintenance we didn't plan. Team's awake, root cause hunt is on, calm updates every 15 minutes.
6. We broke it, we found it (mostly), and we're fixing it before your morning coffee needs us.
7. Status: down, acknowledged, humans on it. No data lost, no drama — next update in 15 minutes.

## Comparison

- Candidate 1 is warm and reassuring, but "we're on it" is generic status-page filler; the coffee detail does most of the work.
- Candidate 2 has the sharpest single image — a nap nobody scheduled — and concrete proof of work ("logs are open") plus a promised next update. It reads instantly at 3 A.M.
- Candidate 3 is close to candidate 2 but repeats the nap idea less crisply and uses the filler phrase "next calm update."
- Candidate 4 is vivid and human, but longer in feel and has no next-update promise, so a customer still has to guess when to check back.
- Candidate 5 leans on jargon ("root cause hunt") and sounds like a post-mortem headline rather than a live 3 A.M. line.
- Candidate 6 is funny and honest, but "we found it (mostly)" undercuts trust a little, and there is no update cadence.
- Candidate 7 is the steadiest and most factual, but it is also the driest — nothing to smile at, so it is easy to skim past in a head-to-head.

## Picked line

Picked: candidate 2 as the base, after one revision round.

Final line: Prod took a nap it wasn't scheduled for. Engineers are awake, logs are open, coffee's hot — next update in 15 minutes.

Why this one: the unscheduled-nap image admits the outage without panic language, "logs are open" tells a tired engineer the work has actually started, and the 15-minute promise gives a nervous customer a concrete reason to stop refreshing. It is one breath, well under the 140-character gate, with no shouting and no empty "thanks for your patience."

## Revision round

What I tweaked: I merged the strongest detail from candidate 1 into candidate 2. Candidate 2 originally ended "...logs are open, next update in 15 minutes." I inserted "coffee's hot —" before the update promise, borrowing candidate 1's coffee image.

Why: candidate 2 was sharp but a touch bare; candidate 1 was warm but generic. Adding the small, concrete coffee detail keeps the line funny and human at 3 A.M. without softening the facts, and the dash keeps the promised update cadence as the closing beat. I verified the revised line locally (118 characters, single line) after the change.
