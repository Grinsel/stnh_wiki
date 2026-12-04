# Galactic Politics

- **Type:** Event
- **ID:** `STH_policy.10`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.10](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Galactic Politics (text key `STH_policy.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The \[Root.GetName\] has always played a pivotal role on the galactic stage and when we speak with a powerful voice, other lesser empires must listen or face the consequences.

Through the Galactic Forum we may reach out to our neighbours and make them listen to our views.

**Condition** (this text is used if):

- Is Pacifist OR Is Xenophile

## Description variant 2 of 4

Our role on the galactic stage has always been to promote unity and freedom and ensure the whole galaxy experiences the peace and freedoms that we experience within \[Root.GetName\].

Through the Galactic Forums the empires of the Milky Way come together to negotiate and attempt to shape the galaxy with words and not torpedoes.

**Condition** (this text is used if):

- Is Authoritarian OR Is Xenophobe OR Is Militarist

## Description variant 3 of 4

Our place in the galaxy has always been important, and every decision we should take must prove profitable for us.

Our investment in the Galactic Forum will provide us with a seat at the galactic table where we can ensure that events work out in the best interest of the \[Root.GetName\].

**Condition** (this text is used if):

- Is Materialist

## Description variant 4 of 4

Our ascension to a place of Galactic power has put us in a strong position to relay the word of our Gods and help others to see the way forward.

The Galactic Forum will allow us to influence and preach our position to the wider community.

**Condition** (this text is used if):

- Is Spiritualist

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"galactic_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"galactic_envoy_leader"*
- Set country flag *"galactic_diplomacy_engaged"*

## Options (13)

1. Condemn a War.
2. Improve Relations.
3. End a Rivalry.
4. Negotiate a Ceasefire.
5. Request War Support.
6. Establish a Truce.
7. Fleet Maneuvers.
8. Establish a Neutral Zone.
9. Renew a Neutral Zone.
10. Re-Negotiate a Neutral Zone.
11. Repeal the Treaty of Algeron.
12. Return to Previous Menu.
13. Goodbye.

## Option 1 of 13: Condemn a War.

Button text key: `STH_policy.10.a`

### Requires

The option can only be picked if:

- **For any country where:**
  - Has communications with Root
  - Is AI-controlled
  - Is the war leader
  - **Not:** Is the same as Root
  - Is a normal country

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.20](https://www.stnewhorizons.org/ai/events/STH_policy.20.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)

## Option 2 of 13: Improve Relations.

Button text key: `STH_policy.10.b`

### Requires

The option can only be picked if:

- Has adopted tradition **Expanded Policies**
- **Not:** Country flag *"policy_peace_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.25](https://www.stnewhorizons.org/ai/events/STH_policy.25.md)

### Triggers events

- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`)

## Option 3 of 13: End a Rivalry.

Button text key: `STH_policy.10.c`

### Requires

The option can only be picked if:

- Has adopted tradition **Expanded Policies**
- **Not:** Country flag *"policy_peace_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.33](https://www.stnewhorizons.org/ai/events/STH_policy.33.md)

### Triggers events

- [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`)

## Option 4 of 13: Negotiate a Ceasefire.

Button text key: `STH_policy.10.d`

### Requires

The option can only be picked if:

- Has adopted tradition **Expanded Policies**
- **Not:** Country flag *"policy_peace_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.40](https://www.stnewhorizons.org/ai/events/STH_policy.40.md)

### Triggers events

- [Peacekeeping](https://www.stnewhorizons.org/ai/events/STH_policy.40.md) (`STH_policy.40`)

## Option 5 of 13: Request War Support.

Button text key: `STH_policy.10.e`

### Requires

The option can only be picked if:

- Has adopted tradition **Political Parties**
- Is at war
- **Not:** Country flag *"policy_war_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.50](https://www.stnewhorizons.org/ai/events/STH_policy.50.md)

### Triggers events

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.50.md) (`STH_policy.50`)

## Option 6 of 13: Establish a Truce.

Button text key: `STH_policy.10.i`

### Requires

The option can only be picked if:

- Has adopted tradition **Force of Will Traditions**
- **Not:** Country flag *"policy_truce_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.60](https://www.stnewhorizons.org/ai/events/STH_policy.60.md)

### Triggers events

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`)

## Option 7 of 13: Fleet Maneuvers.

Button text key: `STH_policy.10.h`

### Requires

The option can only be picked if:

- Has adopted tradition **Politicking**
- Years passed: more than 20
- Country type is **Fail text**
- Is at peace
- Is independent
- Fleet power: more than 8000
- **None of these:**
  - Country flag *"fleet_exercise"* is set
  - Has **Gestalt Consciousness** ethic
- **For any owned leader where:**
  - Is Stnh Commander: **yes**
- **For any system within borders where:**
  - **Any Country Neighbor To System:**
    - Has communications with The root scope
    - Country type is **Fail text**
    - Is independent
    - **None of these:**
      - Country flag *"exercise_neighbor"* is set
      - Is at war with The root scope
      - Is the same as The root scope
      - Is the same species as The root scope
      - **The root scope:**
        - Is Protective To: Prev
      - **The root scope:**
        - Is Friendly To: Prev
      - **The root scope:**
        - Is Loyal To: Prev

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [diplomatic.1000](https://www.stnewhorizons.org/ai/events/diplomatic.1000.md)

### Triggers events

- [Fleet Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1000.md) (`diplomatic.1000`)

## Option 8 of 13: Establish a Neutral Zone.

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

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.150](https://www.stnewhorizons.org/ai/events/theFederation.150.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)

## Option 9 of 13: Renew a Neutral Zone.

Button text key: `theFederation.90.j`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"neutralZoneFor:@Root"* is set

### Shows if

The option is only shown if:

- Is player-controlled
- **For any country where:**
  - Country flag *"neutralZoneFor:@Root"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.170](https://www.stnewhorizons.org/ai/events/theFederation.170.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`)

## Option 10 of 13: Re-Negotiate a Neutral Zone.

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

- Is player-controlled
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

### Triggers events

- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`)

## Option 11 of 13: Repeal the Treaty of Algeron.

Button text key: `STH_policy.10.j`

### Requires

The option can only be picked if:

- Country flag *"federation_tomed_algeron_cloak_banned"* is set
- **For any country where:**
  - Country flag *"romulan_star_empire"* is set
  - Has communications with The root scope

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"federation_tomed_algeron_cloak_banned"* is set
- **For any country where:**
  - Country flag *"romulan_star_empire"* is set
  - Has communications with The root scope

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.66](https://www.stnewhorizons.org/ai/events/STH_policy.66.md)

### Triggers events

- [Repeal the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.66.md) (`STH_policy.66`)

## Option 12 of 13: Return to Previous Menu.

Button text key: `STH_federation_council.102.e`

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"theFederation_came_from_90"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Option 13 of 13: Goodbye.

Button text key: `STH_naval_museum.1000.z`

### Effects

- Custom Gui: Enclave Curator Option

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"galactic_diplomacy_engaged"*

## Triggered By (5)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 8 "Galactic Politics."
- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - via option 6 "Back."
- [Repeal the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.66.md) (`STH_policy.66`) - via option 2 "Maintain the treaty."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 2 "Galactic Politics Menu."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 11 "Contact our Embassies."

## Triggers (12)

Events this event fires:

- [Fleet Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1000.md) (`diplomatic.1000`) - from option 7
- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - from option 1
- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`) - from option 2
- [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`) - from option 3
- [Peacekeeping](https://www.stnewhorizons.org/ai/events/STH_policy.40.md) (`STH_policy.40`) - from option 4
- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.50.md) (`STH_policy.50`) - from option 5
- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`) - from option 6
- [Repeal the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.66.md) (`STH_policy.66`) - from option 11
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 12
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - from option 8
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - from option 9
- [Re-negotiate a Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.190.md) (`theFederation.190`) - from option 10

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) <- **this event**

## Flags set by this event

`galactic_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
