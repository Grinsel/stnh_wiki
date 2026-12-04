# Incoming Message

- **Type:** Event
- **ID:** `STH_war_story.34`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.34](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Incoming Message (text key `STH_war_story.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

President \[Root.GetRulerName\], your Federation of Planets promised \[new_member_planet_owner.GetName\] safety and protection as part of your union, yet we have been targeted because we bringing our worlds closer. Your promised us protection, so now we ask you make good on this promise. Help us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New Member Planet
  - Remember this as target *"new_member_planet"*
  - **The owner:**
    - Remember this as target *"new_member_planet_owner"*

## Options (1)

1. Send Aid.

## Option 1 of 1: Send Aid.

Button text key: `STH_war_story.34.a`

### Effects

- **Enable special project:**
  - Name: Aid Attacked Planet
  - Location: Event Target:New Member Planet
- **Enable special project:**
  - Name: Aid Attacked Planet
  - Location: Event Target:New Member Planet

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
