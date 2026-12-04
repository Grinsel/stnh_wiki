# sth_start.19

- **Type:** Event
- **ID:** `sth_start.19`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.19](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country type is **Global Event**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.19"*
- Add Appropriate Start Techs: **yes**
- **If the following is true:**
  - Is Tng Era: **yes**
  - **Not:** Country flag *"tng_techs_added"* is set
- **Then do:**
  - Grant All Tier 4 5: **yes**
  - *Log: "sth_start.19 TNG - \[THIS.GetName\]"*
- **If the following is true:**
  - Country flag *"undine_vanguard"* is set
- **Then do:**
  - Add Undine Start Tech: **yes**
- **If the following is true:**
  - Country flag *"cardassian_union"* is set
- **Then do:**
  - Add Tng Cardassian Tech: **yes**
- **If the following is true:**
  - Country flag *"vau_nakat_order"* is set
- **Then do:**
  - Add Appropriate Start Techs: **yes**
- Set country flag *"starting_techs_added_via_start"*
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Country type is **Great House**
      - Has active modifier **AI Bonuses**
  - Apply modifier **"AI Bonuses"** for -1 days

## Triggered By (1)

Events that fire this event:

- [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`)
- depth 1: [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md)
- depth 2: [`STH_fix.139`](https://www.stnewhorizons.org/ai/events/STH_fix.139.md)
- depth 2: [`sth_start.11`](https://www.stnewhorizons.org/ai/events/sth_start.11.md)
- depth 2: [`sth_start.19`](https://www.stnewhorizons.org/ai/events/sth_start.19.md) <- **this event**

## Flags set by this event

`starting_techs_added_via_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
