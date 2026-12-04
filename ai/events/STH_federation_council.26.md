# Federation Council Session

- **Type:** Event
- **ID:** `STH_federation_council.26`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.26](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Council Session (text key `STH_federation_council.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we would like to take some time to discuss the ongoing plans to bring \[fed_military_state.GetName\] into the United Federation of Planets, we have understand that this new state are not afraid of taking the military route and we have some concerns about whether this will create a dangerous tone within the United Federation of Planets.

Your urgent response would be appreciated \[Root.GetRulerTitle\].

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ufp_council_discussions"* is set
- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
  - Country flag *"united_federation_of_planets_member"* is set OR Country type is **Ufp Member World**
- **FromFrom:**
  - Has Ufp Membership Situation Stage 1: OR Has Ufp Membership Situation Stage 2:
  - Situation Progress: more than 100
- **FROM:**
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has civic **Warrior Culture**
  - Country flag *"federationAccessionState"* is set
  - **Not:** Country flag *"federation_integration_objection_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ufp_council_discussions"*
- **Pick a random country:**
  - **Where:**
    - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
    - Country flag *"united_federation_of_planets_member"* is set OR Country type is **Ufp Member World**
  - Set country flag *"fed_concerned_state"*
  - Remember this as target *"fed_concerned_state"*
  - **The leader:**
    - Remember this as target *"fed_concerned_state_leader"*
- **From:**
  - Remember this as target *"fed_military_state"*
  - Set country flag *"federation_integration_objection_cooldown"* (2000 days)
  - **The leader:**
    - Remember this as target *"fed_military_state_leader"*

## Options (3)

1. The Federation ideals are unshakeable.
2. We shall arrange a conference between both sides.
3. This is not your concern.

## Option 1 of 3: The Federation ideals are unshakeable.

Button text key: `STH_federation_council.26.a`

### Shows if

The option is only shown if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **Response text:** We agree and are willing to trust your judgement, we will watch this new member world closely for any sign of trouble.
- **FromFrom:**
  - -50 Add Situation Progress
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_min"* towards The root scope

## Option 2 of 3: We shall arrange a conference between both sides.

Button text key: `STH_federation_council.26.b`

### Shows if

The option is only shown if:

- Has Influence: Amount: at least 50

### Effects

- Small Fixed Influence Cost: **yes**
- Trigger event [STH_federation_council.22](https://www.stnewhorizons.org/ai/events/STH_federation_council.22.md) after 3 days
- **FromFrom:**
  - Set Situation Locked: **yes**

### Triggers events

- [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.22.md) (`STH_federation_council.22`)

## Option 3 of 3: This is not your concern.

Button text key: `STH_federation_council.26.c`

### Effects

- **Response text:** We agree and are willing to trust your judgement, we will watch this new member world closely for any sign of trouble.
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_major"* towards The root scope

## Triggers (1)

Events this event fires:

- [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.22.md) (`STH_federation_council.22`) - from option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.26.md) (`STH_federation_council.26`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.26.md) (`STH_federation_council.26`) <- **this event**
- depth 1: [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.22.md) (`STH_federation_council.22`)

## Flags set by this event

`fed_concerned_state`, `federation_integration_objection_cooldown`, `ufp_council_discussions`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
