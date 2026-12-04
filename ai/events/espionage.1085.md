# Implicated in a Plot

- **Type:** Event
- **ID:** `espionage.1085`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1085](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1085)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Implicated in a Plot (text key `espionage.1085.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_decryption` ([image](https://www.stnewhorizons.org/pictures/decryption.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have been implicated in a plot against the \[from.GetName\]. So vague is the allegation that we cannot definitively state whether or not they are on to something.

Our own spies protest that the allegation is baseless, claiming this is likely either a defensive, counter-espionage response from one of our targets - or else a smear campaign being conducted by some third party. Whatever the reason or cause, the \[from.GetName\] have taken offense.

**Condition** (this text is used if):

- **Not:** Country flag *"first_spynetwork"* is set

## Description variant 2 of 2

Amazingly, we have been implicated in some vaguely-defined plot against the \[from.GetName\]. It's a ridiculous allegation, given our complete lack of foreign espionage activity so far - but then, the \[from.GetAdj\] would have no way of knowing how truly ridiculous the allegation is.

It would seem that parties unknown are attempting to frame us for their own misdemeanors - or perhaps simply to sow some diplomatic chaos. Whatever the reason or cause, the \[from.GetName\] have taken offense.

**Condition** (this text is used if):

- Country flag *"insidious_plot_samecountry"* is set

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (2)

1. Curious.
2. Unfortunate.

## Option 1 of 2: Curious.

Button text key: `CURIOUS`

### Shows if

The option is only shown if:

- **None of the following:**
  - **All of:**
    - Has Federation: **yes**
    - **The source:**
      - Has Federation: **yes**
    - **The federation:**
      - Is the same as The source -> The federation

## Option 2 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

### Shows if

The option is only shown if:

- Has Federation: **yes**
- **The source:**
  - Has Federation: **yes**
- **The federation:**
  - Is the same as The source -> The federation

## Triggered By (3)

Events that fire this event:

- [Insidious Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1081.md) (`espionage.1081`) - via its own effects (not a specific option)
- [Suspect Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1082.md) (`espionage.1082`) - via option 1 "This potential outrage cannot be tolerated."
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3012.md) (`operation.3012`) - via option 1 "Play along. We'll keep this deception to ourselves."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3012.md) (`operation.3012`)
- depth 2: [Implicated in a Plot](https://www.stnewhorizons.org/ai/events/espionage.1085.md) (`espionage.1085`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
