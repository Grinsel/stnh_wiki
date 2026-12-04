# STH_undine_story.997

- **Type:** Event
- **ID:** `STH_undine_story.997`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.997](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.997)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is AI-controlled
- Years passed: at least 10

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "AI Undine Tech update"*
- **Give Technology:**
  - Tech: Fluidic Rift Generator
  - Message: **no**
- **Give Technology:**
  - Tech: Bio-World Creation
  - Message: **no**
- **Give Technology:**
  - Tech: Home among the Solid
  - Message: **no**
- **Give Technology:**
  - Tech: Planet Ravager
  - Message: **no**
- Add Research Option: Undine Planet Killer

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
