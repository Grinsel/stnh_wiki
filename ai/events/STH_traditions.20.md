# STH_traditions.20

- **Type:** Event
- **ID:** `STH_traditions.20`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.20](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tradition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **Not:** Country flag *"traditions_20_cooldown"* is set
- Has Active Tradition: Ever Victorious OR Has adopted tradition **Ever Victorious**
- **FROM:**
  - Is Rival: Event Target:Klingon Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Medium Fixed Influence Reward: **yes**
- Large Fixed Unity Reward: **yes**
- Set country flag *"traditions_20_cooldown"* (60 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

## Flags set by this event

`traditions_20_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
