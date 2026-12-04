# Federation Diplomatic Escort

- **Type:** Event
- **ID:** `STH_federation_council.25`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.25](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Diplomatic Escort (text key `STH_federation_council.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Failure to attend the planned conference has resulted in insult to both sides and a lot of anger being vented back in the Federation Council chambers.

Hopefully our diplomatic service can undo some of this damage.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"diplomatic_ship"* is set
  - Remove ship flag *"diplomatic_ship"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Leader is Escorting a Diplomat**
  - Lose trait: **Leader is Escorting a Diplomat**
- **If the following is true:**
  - **For any country where:**
    - Country flag *"fed_pacifist_state"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fed_pacifist_state"* is set
    - Remove country flag *"fed_pacifist_state"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"fed_pacifist_state"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fed_pacifist_state"* is set
    - Remove country flag *"fed_pacifist_state"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"fed_auth_state"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fed_auth_state"* is set
    - Remove country flag *"fed_auth_state"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_major"* towards The root scope -> The owner
  - Remove country flag *"fed_concerned_state"*

## Options (1)

1. Very concerning.

## Option 1 of 1: Very concerning.

Button text key: `STH_federation_council.25.a`

### Effects

- **The owner:**
  - Medium Fixed Unity Reward: **yes**
  - Remove country flag *"ufp_council_discussions"*
  - Apply modifier **"Bad spirits across UFP Member Worlds"** for 360 days
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
    - Set Situation Locked: **no**
    - -100 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
