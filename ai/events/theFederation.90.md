# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.90`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.90](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Legislators from across the \[Root.GetName\], from \[member_world_1.Capital.GetName\] to \[member_world_2.Capital.GetName\] have converged on \[Root.Capital.GetName\] for the Federation Council Agenda session, which is hosted every two years.

\[Root.GetRulerTitle\] \[federationRuler.GetName\] opens the session welcoming the gathered Council Members before passing the floor to \[member_world_2.GetRulerTitle\] \[member_world_2.GetRulerName\] of \[member_world_2.Capital.GetName\].

Several hours of policy debate ensue, leaving \[Root.GetRulerTitle\] \[federationRuler.GetName\] to ponder \[federationRuler.GetHerHis\] recommendation for the next two years.

## Description variant 2 of 2

Legislators from across the \[Root.GetName\], from \[Root.Capital.GetName\] to \[member_world_1.Capital.GetName\] have converged on \[Root.Capital.GetName\] for the Union Council Agenda session every two years.

\[Root.GetRulerTitle\] \[Root.Leader.GetName\] opens the session welcoming the gathered Council Members before passing the floor to \[member_world_1.GetRulerTitle\] \[member_world_1.GetRulerName\] of \[member_world_1.Capital.GetName\].

Several hours of policy debate ensue, leaving \[Root.GetRulerTitle\] \[Root.Leader.GetName\] to ponder \[Root.Leader.GetHerHis\] recommendation for the next two years.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"interstellar_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"federation_council_effect"* (600 days)
- Remember this as target *"ufp_owner"*
- **The leader:**
  - Remember this as target *"federationRuler"*
- **Pick a random country:**
  - **Where:**
    - Is Ufp Member World: OR Is Isu Member World:
  - Remember this as target *"member_world_1"*
- **Pick a random country:**
  - **Where:**
    - Is Ufp Member World: OR Is Isu Member World:
    - **Not:** Is the same as Target "member world 1"
  - Remember this as target *"member_world_2"*
- **For every country:**
  - **Where:**
    - **None of the following:**
      - Valid Federation Candidate: **yes**
      - Is a subject/vassal
    - Country flag *"federationAccessionState"* is set
  - Remove country flag *"federationAccessionState"*
  - Set variable *"accession_progress"* = 0
- **Pick a random country:**
  - **Where:**
    - Is a subject/vassal OR Valid Federation Candidate:
    - Country flag *"federationAccessionState"* is set
  - Remember this as target *"accession_state"*

## Options (12)

1. Begin accession talks with potential member worlds.
2. Begin accession talks with potential member worlds.
3. Begin accession talks with potential member worlds.
4. Expand diplomatic outreach to neighbouring worlds.
5. Offer to mediate a dispute.
6. React to a galactic conflict.
7. Establish a Neutral Zone.
8. Renew a Neutral Zone.
9. Re-Negotiate a Neutral Zone.
10. Address the Federation Council directly.
11. Contact our Embassies.
12. Call the Council session to a close.

## Option 1 of 12: Begin accession talks with potential member worlds.

Button text key: `theFederation.90.a`

### Requires

The option can only be picked if:

- **None of these:**
  - **Country Has Situation:**
    - SITUATION: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
- **Any one of:**
  - **For any country where:**
    - Valid Federation Candidate: **yes**
  - **All of:**
    - Has Federation: **yes**
    - Is federation leader
    - The federation exists
    - **The federation:**
      - Has Federation Type: Galactic Union OR Has Federation Type: Coalition of Planets

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Valid Federation Candidate: OR Is a subject/vassal OR Is Agency Country:

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.112](https://www.stnewhorizons.org/ai/events/theFederation.112.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.112.md) (`theFederation.112`)

## Option 2 of 12: Begin accession talks with potential member worlds.

Button text key: `theFederation.90.a`

### Requires

The option can only be picked if:

- **None of the following:**
  - **For any country where:**
    - Country flag *"federationAccessionState"* is set
- **Any one of:**
  - **For any country where:**
    - Valid Federation Candidate: **yes**
  - **All of:**
    - Has Federation: **yes**
    - Is federation leader
    - The federation exists
    - **The federation:**
      - Has Federation Type: Galactic Union OR Has Federation Type: Coalition of Planets

### Shows if

The option is only shown if:

- Country flag *"interstellar_union"* is set
- **For any country where:**
  - Valid Federation Candidate: OR Is a subject/vassal OR Is Agency Country:
- **None of the following:**
  - **For any country where:**
    - Country flag *"federationAccessionState"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.91](https://www.stnewhorizons.org/ai/events/theFederation.91.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 40`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`)

## Option 3 of 12: Begin accession talks with potential member worlds.

Button text key: `theFederation.90.a`

### Requires

The option can only be picked if:

- Target "accession state" exists

### Shows if

The option is only shown if:

- Target "accession state" exists
- Country flag *"interstellar_union"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.93](https://www.stnewhorizons.org/ai/events/theFederation.93.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.93.md) (`theFederation.93`)

## Option 4 of 12: Expand diplomatic outreach to neighbouring worlds.

Button text key: `theFederation.90.c`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **For any neighboring country where:**
    - Has communications with Root
    - Is AI-controlled
    - **None of these:**
      - Is at war with Root
      - Is the same as Root
    - Is a normal country

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"interstellar_union"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.95](https://www.stnewhorizons.org/ai/events/theFederation.95.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`)

## Option 5 of 12: Offer to mediate a dispute.

Button text key: `theFederation.90.h`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Has Special Project: Facilitate \[fedCouncilMediateA.GetName\] - \[fedCouncilMediateB.GetName\] Talks
    - Has Special Project: Facilitate \[fedCouncilMediateA.GetName\] - \[fedCouncilMediateB.GetName\] Talks
  - **For any country where:**
    - Is a normal country
    - Is not an Assimilator
    - Has communications with ROOT
    - **Not:** Is the same as ROOT
    - **Opinion:**
      - Who: ROOT
      - Value: more than 20
    - **For any country where:**
      - Is a normal country
      - Is not an Assimilator
      - **None of these:**
        - Is the same as ROOT
        - Is the same as PREV
      - **Opinion:**
        - Who: Previous
        - Value: fewer than -20
      - Has communications with ROOT
      - Has communications with PREV

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.120](https://www.stnewhorizons.org/ai/events/theFederation.120.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`)

## Option 6 of 12: React to a galactic conflict.

Button text key: `theFederation.90.d`

### Requires

The option can only be picked if:

- **For any country where:**
  - Has communications with Root
  - Is AI-controlled
  - Is the war leader
  - **Not:** Is the same as Root
  - Is a normal country

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.96](https://www.stnewhorizons.org/ai/events/theFederation.96.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`)

## Option 7 of 12: Establish a Neutral Zone.

Button text key: `theFederation.90.i`

### Requires

The option can only be picked if:

- Is player-controlled
- **For any neighboring country where:**
  - Is a normal country
  - Num Starbases: more than 8
  - **None of the following:**
    - **Opinion:**
      - Who: Root
      - Value: more than -50
  - **Not:** Is at war with The root scope
  - **Any one of:**
    - Is independent
    - **All of:**
      - Is a subject/vassal
      - **None of the following:**
        - **The overlord:**
          - Is the same as The root scope
  - Is not an Assimilator
  - **None of the following:**
    - **For any country where:**
      - Country flag *"neutralZoneFor:@Root"* is set
      - Country flag *"neutralZoneFor:@Prev"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.150](https://www.stnewhorizons.org/ai/events/theFederation.150.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)

## Option 8 of 12: Renew a Neutral Zone.

Button text key: `theFederation.90.j`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"neutralZoneFor:@Root"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"neutralZoneFor:@Root"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.170](https://www.stnewhorizons.org/ai/events/theFederation.170.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`)

## Option 9 of 12: Re-Negotiate a Neutral Zone.

Button text key: `theFederation.90.q`

### Requires

The option can only be picked if:

- **Any one of:**
  - **For any country where:**
    - Country flag *"neutralZoneFor:@Root"* is set
  - **For any country where:**
    - Country flag *"dmZoneFor:@Root"* is set
  - **For any country where:**
    - Country flag *"tngNeutralZoneFor:@Root"* is set

### Shows if

The option is only shown if:

- **Any one of:**
  - **For any country where:**
    - Country flag *"neutralZoneFor:@Root"* is set
  - **For any country where:**
    - Country flag *"dmZoneFor:@Root"* is set
  - **For any country where:**
    - Country flag *"tngNeutralZoneFor:@Root"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.190](https://www.stnewhorizons.org/ai/events/theFederation.190.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

### Triggers events

- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`)

## Option 10 of 12: Address the Federation Council directly.

Button text key: `theFederation.90.u`

**Tooltip:** *Open the menu to manage Federation member worlds and make requests to the assembled UFP Members.* (key `theFederation.90.u.tooltip`)

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"federation_council_country"* is set

### Effects

- ***Behind the scenes:***
  - Set country flag *"theFederation_came_from_90"* (30 days)
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

### Flags set

`theFederation_came_from_90`

## Option 11 of 12: Contact our Embassies.

Button text key: `theFederation.90.s`

**Tooltip:** *Open the Galactic Diplomacy menu to engage in advanced diplomatic options.* (key `theFederation.90.s.tooltip`)

### Shows if

The option is only shown if:

- Has adopted tradition **Politics Traditions**

### Effects

- ***Behind the scenes:***
  - Set country flag *"theFederation_came_from_90"* (30 days)
  - Trigger event [STH_policy.10](https://www.stnewhorizons.org/ai/events/STH_policy.10.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

### Triggers events

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)

### Flags set

`theFederation_came_from_90`

## Option 12 of 12: Call the Council session to a close.

Button text key: `theFederation.90.g`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (11)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 12 "Return to Previous Menu."
- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 12 "Return to Previous Menu."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`) - via option 7 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.93.md) (`theFederation.93`) - via option 5 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) - via option 6 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) - via option 6 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.112.md) (`theFederation.112`) - via option 7 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) - via option 6 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - via option 5 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - via option 5 "Back."
- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`) - via option 5 "Back."

## Triggers (11)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 10
- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - from option 11
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.91.md) (`theFederation.91`) - from option 2
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.93.md) (`theFederation.93`) - from option 3
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) - from option 4
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) - from option 6
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.112.md) (`theFederation.112`) - from option 1
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - from option 7
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - from option 8
- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`) - from option 9

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) <- **this event**

## Flags set by this event

`federation_council_effect`, `theFederation_came_from_90`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
