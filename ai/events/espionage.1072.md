# Allegations of Espionage

- **Type:** Event
- **ID:** `espionage.1072`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1072](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1072)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Allegations of Espionage (text key `espionage.1072.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_bad` ([image](https://www.stnewhorizons.org/pictures/diplomacy_bad.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

The \[from.GetName\] accuses us of hostile espionage. Their claims - that we sent operatives to conduct abhorrent acts of aggression against them - are built upon shaky and misattributed evidence.

Whatever the credibility or reasoning behind this allegation, it has resulted in a diplomatic sanction from the \[from.GetName\]. We are not likely to see any direct consequences from this, but it's unlikely this smear will go unnoticed by any of their other allies, or even our own.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text: Unfortunate. (key `UNFORTUNATE`)

This button text is used if:

- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe

### Effects

- **If the following is true:**
  - **The source:**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **Tooltip info:**
    - **The source:**
      - Apply opinion modifier *"opinion_smear_campaign_espionage"* towards The root scope
      - **The federation:**
        - -20 Add Cohesion
- **Otherwise:**
  - **Tooltip info:**
    - **The source:**
      - Apply opinion modifier *"opinion_smear_campaign_espionage"* towards The root scope

## Triggered By (2)

Events that fire this event:

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - via option 2 "The galaxy shall hear of this!", option 5 "Somebody must be held accountable."
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3010.md) (`operation.3010`) - via option 1 "Play along. We'll keep this deception to ourselves."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Allegations of Espionage](https://www.stnewhorizons.org/ai/events/espionage.1072.md) (`espionage.1072`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
