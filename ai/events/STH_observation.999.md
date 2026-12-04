# STH_observation.999

- **Type:** Event
- **ID:** `STH_observation.999`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.999](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_observation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"romulan_star_empire"* is set OR Country flag *"ferengi_alliance"* is set OR Country flag *"cardassian_union"* is set OR Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"situation_warpcapable_federation_membership_event_cooldown"* is set
- **FromFrom:**
  - Is Situation Type: Warp Capable Empire Federation Membership
  - **Not:** Has Situation Flag: Situation Warpcapable Federation Membership Event Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From -> The capital planet:**
  - **If the following is true:**
    - Has Observation Outpost: **yes**
  - **Then do:**
    - **Randomly choose one of:**
      - **25:**
        - **The planet:**
          - **Carrier Event:**
            - Id: STH Observation.151
            - `days = 90`
            - +30
      - **25:**
        - **The planet:**
          - **Carrier Event:**
            - Id: STH Observation.149
            - `days = 90`
            - +30
      - **50:**
- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Warpcapable Federation Membership Event Cooldown
    - `years = 5`
- Set country flag *"situation_warpcapable_federation_membership_event_cooldown"* (5 years)

## Flags set by this event

`situation_warpcapable_federation_membership_event_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
