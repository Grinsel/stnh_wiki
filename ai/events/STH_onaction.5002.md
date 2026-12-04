# STH_onaction.5002

- **Type:** Event
- **ID:** `STH_onaction.5002`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.5002](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.5002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"sth_subject_aux_cleanup_pending"* is set
- Is AI-controlled
- Can Have Agency Science Naval Shipyard: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"sth_subject_aux_cleanup_pending"*
- **If the following is true:**
  - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"starfleet_naval_museum_country"* is set
    - Destroy country: yes
  - **Pick a random country:**
    - **Where:**
      - Country flag *"starfleet_science_country"* is set
    - Destroy country: yes
  - **Pick a random country:**
    - **Where:**
      - Country flag *"federation_council_country"* is set
    - Destroy country: yes
- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"terran_naval_museum_country"* is set
    - Destroy country: yes
  - **Pick a random country:**
    - **Where:**
      - Country flag *"terran_science_country"* is set
    - Destroy country: yes
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"confederation_naval_museum_country"* is set
    - Destroy country: yes
  - **Pick a random country:**
    - **Where:**
      - Country flag *"confederation_science_country"* is set
    - Destroy country: yes
- **If the following is true:**
  - Country flag *"klingon_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_war_museum_country"* is set
    - Destroy country: yes
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_science_country"* is set
    - Destroy country: yes
- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"praetorian_naval_museum_country"* is set
    - Destroy country: yes
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_science_country"* is set
    - Destroy country: yes
- **If the following is true:**
  - Country flag *"the_dominion"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"dominion_science_country"* is set
    - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
