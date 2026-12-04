# STH_united_earth_story.21

- **Type:** Event
- **ID:** `STH_united_earth_story.21`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.21](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_united_earth_story_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"xindi_weapon_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"xindi_probe_2_destroyed"*
- **If the following is true:**
  - Country flag *"xindi_weapon_target_country"* is set
  - **The source:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: Xindi Weapon Enemy
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Sol Earth
    - **The planet:**
      - **Carrier Event:**
        - Id: STH United Earth Story.22
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - **Reverse Has Relation Flag:**
        - Who: From
        - Flag: Xindi Weapon Enemy
      - Country flag *"xindi_weapon_target_country"* is set
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Carrier Flag: Sol Earth
      - **The planet:**
        - **Carrier Event:**
          - Id: STH United Earth Story.22

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`xindi_probe_2_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
