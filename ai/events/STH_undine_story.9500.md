# Brood Node Severed

- **Type:** Event
- **ID:** `STH_undine_story.9500`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.9500](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Brood Node Severed (text key `STH_undine_story.9500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The destruction of an infested world has disrupted the local brood's coordination. New organisms will adapt; the hunt continues.

## Trigger Conditions

The event can only fire if:

- Is Undine Empire: **yes**
- **Not:** Country flag *"sth_undine_strategic_setback_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_undine_strategic_setback_cooldown"* (5 years)
- Apply modifier **"Brood Disruption"** for 720 days

## Options (1)

1. The weak will perish.

## Option 1 of 1: The weak will perish.

Button text key: `STH_undine_story.9500.a`

## Flags set by this event

`sth_undine_strategic_setback_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
