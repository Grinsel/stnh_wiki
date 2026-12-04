# Scientist no longer interested in synthetic research

- **Type:** Event
- **ID:** `STH_admonition.15`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.15](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Scientist no longer interested in synthetic research (text key `STH_admonition.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid5` ([image](https://www.stnewhorizons.org/pictures/theAndroid5.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[zhat_vash_sci_target_leader2_country.GetRulerTitle\] \[zhat_vash_sci_target_leader2_country.GetRulerName\], one of our leading scientists in the field of artificial life and synthetic development has report to our science directorate that they will no longer be working in this field. When pressed on the matter they declined to answer and seemed to get rather agitated. This is all rather strange.

## Trigger Conditions

The event can only fire if:

- Country flag *"zhat_vash_sci_target_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"zhat_vash_sci_target_country"*
- **Add Stored Research:**
  - Type: Society
  - `amount = -100`

## Options (1)

1. Bad News.

## Option 1 of 1: Bad News.

Button text key: `sth_bad_news`

### Effects

- **Add Stored Research:**
  - Type: Society
  - `amount = -100`
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_sci_target_leader2"* is set
  - **Randomly choose one of:**
    - **20:**
      - Gain trait: **Expertise: Materials**
      - Remove leader flag *"zhat_vash_sci_target_leader2"*
    - **20:**
      - Gain trait: **Expertise: Biology**
      - Remove leader flag *"zhat_vash_sci_target_leader2"*
    - **15:**
      - Gain trait: **Expertise: New Worlds**
      - Remove leader flag *"zhat_vash_sci_target_leader2"*
    - **15:**
      - Gain trait: **Expertise: Military Theory**
      - Remove leader flag *"zhat_vash_sci_target_leader2"*
    - **15:**
      - Gain trait: **Expertise: Computing**
      - Remove leader flag *"zhat_vash_sci_target_leader2"*
    - **10:**
    - **5:**
      - **Kill leader:**
        - Show Notification: **yes**
      - **The owner:**
        - Trigger event [STH_admonition.16](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) after 1 days

### Triggers events

- [Scientist found dead](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) (`STH_admonition.16`)

## Triggered By (1)

Events that fire this event:

- [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`) - via option 1 "Good News."

## Triggers (1)

Events this event fires:

- [Scientist found dead](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) (`STH_admonition.16`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`)
- depth 8: [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`)
- depth 9: [Scientist no longer interested in synthetic research](https://www.stnewhorizons.org/ai/events/STH_admonition.15.md) (`STH_admonition.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
