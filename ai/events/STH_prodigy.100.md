# Proto-Warp Signal Detected

- **Type:** Event
- **ID:** `STH_prodigy.100`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.100](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Proto-Warp Signal Detected (text key `STH_prodigy.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_wormhole` ([image](https://www.stnewhorizons.org/pictures/prodigy_wormhole.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Our monitoring stations have picked up the incoming signal of what can only be a vessel equipped with a Proto-Drive, which in this case can only be the missing USS Protostar.

A local task force fleet was sent to intercept the ship, but we have lost contact, we should send another fleet to investigate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Is not a colony
  - Set Carrier Flag: Prodigy Return Location
  - Remember this globally as target *"prodigy_return_location"*
- **If the following is true:**
  - Country flag *"prodigy_all_the_world_jankom"* is set
- **Then do:**
  - Set country flag *"prodigy_situation_jankom"*
- **If the following is true:**
  - Country flag *"prodigy_sleeping_zero"* is set
- **Then do:**
  - Set country flag *"prodigy_situation_zero"*
- **If the following is true:**
  - Country flag *"prodigy_time_amok_rok_tok"* is set
- **Then do:**
  - Set country flag *"prodigy_situation_roktok"*
- **If the following is true:**
  - Country flag *"prodigy_murf_lives"* is set
- **Then do:**
  - Set country flag *"prodigy_situation_murf"*
- **If the following is true:**
  - Country flag *"prodigy_lostfound_gwyn_loyal"* is set
- **Then do:**
  - Set country flag *"prodigy_situation_gwyn"*

## Options (1)

1. We must investigate.

## Option 1 of 1: We must investigate.

Button text key: `STH_prodigy.100.a`

### Effects

- **Enable special project:**
  - Name: Investigate Proto-Warp Signal
  - Location: Event Target:Prodigy Return Location

## Flags set by this event

`prodigy_situation_gwyn`, `prodigy_situation_jankom`, `prodigy_situation_murf`, `prodigy_situation_roktok`, `prodigy_situation_zero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
