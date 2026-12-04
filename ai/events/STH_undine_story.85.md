# Borg Threat Removed

- **Type:** Event
- **ID:** `STH_undine_story.85`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.85](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.85)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Borg Threat Removed (text key `STH_undine_story.85.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle` ([image](https://www.stnewhorizons.org/pictures/borgBattle.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our biological superiority has won through and the Borg have been removed from our space, this incursion to foul our territory cannot go unpunished.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- The source exists
- **The source:**
  - Country flag *"borg_fluidic_invasion_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_undine_story.85 - Fluidic Invasion Defeated"*
- Set country flag *"borg_fluidic_invasion_defeated"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Add Research Option: Undine Planet Killer
- **Add Tech Progress:**
  - Tech: Undine Planet Killer
  - +0.1 Progress
- Add Research Option: Planet Ravager

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`borg_fluidic_invasion_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
