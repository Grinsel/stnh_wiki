# STH_galactic_war.37

- **Type:** Event
- **ID:** `STH_galactic_war.37`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.37](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is at war with The root scope
  - Remember this as target *"enemyCountry"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"dmZoneFor:@Root"* is set
      - Country flag *"dmZoneFor:@event_target:enemyCountry"* is set
    - **Every System Within Border:**
      - **If the following is true:**
        - Star flag *"dmzFrom:@Root"* is set
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: The root scope
      - **Otherwise, if:**
        - Star flag *"dmzFrom:@event_target:enemyCountry"* is set
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "enemyCountry"
    - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
