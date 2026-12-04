# Federation Council Session

- **Type:** Event
- **ID:** `STH_federation_council.20`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.20](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Council Session (text key `STH_federation_council.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we wish to discuss the ongoing plans to bring \[fed_pacifist_state.GetName\] into the United Federation of Planets, we have researched the ethics of this state and have some concerns about their pacifistic views and whether this will weaken the position of Starfleet and allow other nations to take advantage of the United Federation of Planets.

I look forward to your response \[Root.GetRulerTitle\].

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ufp_council_discussions"* is set
- Country flag *"united_federation_of_planets"* is set
- **For any subject where:**
  - Has **Fanatic Militarist** ethic OR Has **Militarist** ethic OR Has civic **Warrior Culture**
- **FromFrom:**
  - Has Ufp Membership Situation Stage 1: OR Has Ufp Membership Situation Stage 2:
  - Situation Progress: more than 100
- **From:**
  - **Not:** Country flag *"federation_integration_objection_cooldown"* is set
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
  - Country flag *"federationAccessionState"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ufp_council_discussions"*
- **Random Subject:**
  - **Where:**
    - Has **Militarist** ethic OR Has **Authoritarian** ethic OR Has civic **Warrior Culture**
  - Set country flag *"fed_concerned_state"*
  - Remember this as target *"fed_concerned_state"*
  - **The leader:**
    - Remember this as target *"fed_concerned_state_leader"*
- **From:**
  - Remember this as target *"fed_pacifist_state"*
  - **The leader:**
    - Remember this as target *"fed_pacifist_state_leader"*
  - Set country flag *"federation_integration_objection_cooldown"* (2000 days)

## Options (3)

1. The Federation celebrates diversity.
2. We shall arrange a conference between both sides.
3. This is not your concern.

## Option 1 of 3: The Federation celebrates diversity.

Button text key: `STH_federation_council.20.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **Response text:** We trust your word and whilst we are not completely convinced your words have gone a long way in putting our fears to rest.
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_min"* towards The root scope

## Option 2 of 3: We shall arrange a conference between both sides.

Button text key: `STH_federation_council.20.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 50

### Effects

- Small Fixed Influence Cost: **yes**
- Trigger event [STH_federation_council.21](https://www.stnewhorizons.org/ai/events/STH_federation_council.21.md) after 3 days
- **FromFrom:**
  - Set Situation Locked: **yes**

### Triggers events

- [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.21.md) (`STH_federation_council.21`)

## Option 3 of 3: This is not your concern.

Button text key: `STH_federation_council.20.c`

### Effects

- **Response text:** We trust your word and whilst we are not completely convinced your words have gone a long way in putting our fears to rest.
- Small Fixed Unity Reward: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_major"* towards The root scope
- **FromFrom:**
  - -50 Add Situation Progress

## Triggers (1)

Events this event fires:

- [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.21.md) (`STH_federation_council.21`) - from option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.20.md) (`STH_federation_council.20`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.20.md) (`STH_federation_council.20`) <- **this event**
- depth 1: [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.21.md) (`STH_federation_council.21`)

## Flags set by this event

`fed_concerned_state`, `federation_integration_objection_cooldown`, `ufp_council_discussions`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
