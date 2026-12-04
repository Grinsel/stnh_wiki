# Covert Report: Undercover Operation in place

- **Type:** Event
- **ID:** `STH_espionage.10`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.10](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Covert Report: Undercover Operation in place (text key `STH_espionage.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

Tal Shiar Status Update: Our \[Root.GetSpyTitle\] within \[from.target.GetName\] has successfully been imbedded.

\[from.leader.GetName\] will now begin the process of setting up a Spy Network in \[from.target.GetAdj\] space.

**Condition** (this text is used if):

- Has Tal Shiar: **yes**

## Description variant 2 of 6

Permanent documentation file.

As predicted our efforts to infiltrate \[from.target.GetName\] was a success and \[Root.GetSpyTitle\] \[from.leader.GetName\] is now securely in place to begin setting up our operations from within the heart of \[from.target.GetName\] space.

**Condition** (this text is used if):

- Has Obsidian Order: **yes**

## Description variant 3 of 6

Secure Transmission Received.

Our mission to set up operations within \[from.target.GetName\] has been a success and \[Root.GetSpyTitle\] \[from.leader.GetName\] cover is in place. They will begin by setting up a secure base of operations and reporting back their findings.

**Condition** (this text is used if):

- Has Starfleet Intel: **yes**

## Description variant 4 of 6

Dominion Report.

Our initial infilitration of \[from.target.GetName\] has been a completed and \[Root.GetSpyTitle\] \[from.leader.GetName\] is now in a position to begin undermining the efforts of \[from.target.GetName\].

**Condition** (this text is used if):

- Has Dominion Security: **yes**

## Description variant 5 of 6

\[Root.GetRulerTitle\] \[Root.Leader.GetName\] has formally opened this year's session of the Intelligence Oversight Committee.

While day to day operations are generally kept outside the review of \[Root.GetSpeciesAdj\] politicians, the \[Root.GetRulerTitle\] has by law the sole authority to set the Intelligence's strategic objectives.

**Condition** (this text is used if):

- Has Generic Espionage: **yes**

## Description variant 6 of 6

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **None of these:**
  - Has Generic Espionage: **no**
  - Has Tal Shiar: **no**
  - Has Starfleet Intel: **no**
  - Has Obsidian Order: **no**
- \[Root.GetRulerTitle\] \[Root.Leader.GetName\] has formally opened this year's session of the Intelligence Oversight Committee. While day to day operations are generally kept outside the review of \[Root.GetSpeciesAdj\] politicians, the \[Root.GetRulerTitle\] has by law the sole authority to set the Intelligence's strategic objectives.

## Trigger Conditions

The event can only fire if:

- The source -> Target exists

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

## Triggered By (1)

Events that fire this event:

- [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage.2`](https://www.stnewhorizons.org/ai/events/STH_espionage.2.md)
- depth 1: [Covert Report: Undercover Operation in place](https://www.stnewhorizons.org/ai/events/STH_espionage.10.md) (`STH_espionage.10`) <- **this event**
- depth 1: [Spy Network Installed](https://www.stnewhorizons.org/ai/events/STH_espionage.11.md) (`STH_espionage.11`)
- depth 1: [espionage.12.name](https://www.stnewhorizons.org/ai/events/STH_espionage.12.md) (`STH_espionage.12`)
- depth 1: [Section 31 Report](https://www.stnewhorizons.org/ai/events/STH_espionage.14.md) (`STH_espionage.14`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
