# sth_start.31

- **Type:** Event
- **ID:** `sth_start.31`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.31](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.31)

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

- Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.31 - Founder Names"*
- **If the following is true:**
  - Country flag *"the_dominion"* is set
  - Target "founderSpecies" exists
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Is the same species as The previous scope
    - Rename to **"Founder"**
  - **Every Pool Leader:**
    - **Where:**
      - Is the same species as The previous scope
    - Rename to **"Founder"**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
