# Federation Diplomatic Escort

- **Type:** Event
- **ID:** `STH_federation_council.24`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.24](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.24)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Diplomatic Escort (text key `STH_federation_council.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Federation diplomats met with the potential new Federation member to discuss the concerns and it looks like the spirit of the Federations original charter was able to help both sides understand the different philosophies and how they strengthen the ideals the Federation was built on by it's founders.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove ship flag *"diplomatic_ship"*
- **The leader:**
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
  - Remove country flag *"fed_concerned_state"*

## Options (1)

1. The Federation grows stronger.

## Option 1 of 1: The Federation grows stronger.

Button text key: `STH_federation_council.24.a`

### Effects

- **The leader:**
  - +150 Add Experience
- **The owner:**
  - Medium Fixed Unity Reward: **yes**
  - Remove country flag *"ufp_council_discussions"*
  - Apply modifier **"Good spirit across the UFP Member Worlds"** for 360 days
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
    - Set Situation Locked: **no**
    - +75 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
