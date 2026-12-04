# STH_technology.2001

- **Type:** Event
- **ID:** `STH_technology.2001`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2001](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Has ascension perk **Mind Over Matter** OR Empire Can Study Psionic Techs:
- Last Increased Tech: Transcendence

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Pop Group:**
  - **Where:**
    - Is the same species as The root scope OR Has trait **Telepaths**
  - **Modify Species:**
    - Species: This
    - Lose trait: **Telepaths**
    - Gain trait: **Psionic Masters**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
