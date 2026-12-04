# STH_maquis_dmz_story.0

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.0`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.0](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country type is **Demilitarized Zone**
    - Country flag *"dmZoneFor:@event_target:united_federation_of_planets"* is set
    - Country flag *"dmZoneFor:@event_target:cardassian_union"* is set
  - **Every System Within Border:**
    - **If the following is true:**
      - Star flag *"dmZoneFrom:@event_target:united_federation_of_planets"* is set
    - **Then do:**
      - Remove star flag *"dmZoneFrom:@event_target:united_federation_of_planets"*
      - Set star flag *"dmzFrom:@event_target:united_federation_of_planets"*
    - **If the following is true:**
      - Star flag *"dmZoneFrom:@event_target:cardassian_union"* is set
    - **Then do:**
      - Remove star flag *"dmZoneFrom:@event_target:cardassian_union"*
      - Set star flag *"dmzFrom:@event_target:cardassian_union"*
  - **If the following is true:**
    - **None of these:**
      - Country flag *"nzStableDMZ"* is set
      - Country flag *"nzUnstableDMZ"* is set
  - **Then do:**
    - Set variable *"nzTensionDMZ"* = 0
    - **Randomly choose one of:**
      - **15:**
        - **Modifier:**
          - `factor = 10`
          - Global flag *"STH_canon_mode_on"* is set
        - Set country flag *"nzUnstableDMZ"* (2000 days)
      - **15:**
        - Set country flag *"nzStableDMZ"* (720 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`dmzFrom:@event_target:cardassian_union`, `dmzFrom:@event_target:united_federation_of_planets`, `nzStableDMZ`, `nzUnstableDMZ`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
