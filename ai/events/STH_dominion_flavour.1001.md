# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1001`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1001](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The ocean becomes the drop, and the drop becomes the ocean. The Great Link binds all Changelings, and it is in the Link that decisions key to their security are made.

As the swell and sway of the Link turns once again to matters of state, a number of options are available.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**
- Target "founderSpecies" exists
- **Not:** Has policy: *"twoyearly_OFF"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"changeling_infiltration_effect"* (600 days)

## Options (11)

1. Replace a Solid leader.
2. Replace an Envoy.
3. Recall a Changeling Infiltrator.
4. Engage in Contemplations.
5. Engage with Member States.
6. Expand the Dominion's Reach.
7. Invite an ally to join the Dominion.
8. Remove all Dominion Members from our Coalition.
9. Replace our Scientists.
10. Convert Vassals to Member Worlds.
11. Do Nothing.

## Option 1 of 11: Replace a Solid leader.

Button text key: `STH_dominion_flavour.1001.a`

**Tooltip:** *Requires first contact with another Empire.* (key `STH_dominion_flavour.1001.a.tooltip`)

### Requires

The option can only be picked if:

- **For any country where:**
  - Valid Espionage Target: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1010](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`)

## Option 2 of 11: Replace an Envoy.

Button text key: `STH_dominion_flavour.1001.g`

**Tooltip:** *Replace another states envoy and use their position to spread mistrust amongst the solids.* (key `STH_dominion_flavour.1001.g.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"recent_dom_envoy_event"* is set

### Shows if

The option is only shown if:

- **For any relation where:**
  - **Not:** Is Improving Relations With: Root
  - **Not:** Country flag *"recent_envoy_event"* is set
  - **Not:** Is the same species as The root scope
  - **Not:** Is the same species as The root scope -> Ruler
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Improve Relations
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
  - **Not:** Country flag *"recent_country_dom_envoy_event"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1110](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1110.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1110.md) (`STH_dominion_flavour.1110`)

## Option 3 of 11: Recall a Changeling Infiltrator.

Button text key: `STH_dominion_flavour.1001.b`

### Requires

The option can only be picked if:

- **For any country where:**
  - Is a normal country
  - **For any owned leader where:**
    - Leader flag *"changeling_infiltrator_for:@Root"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Is a normal country
  - **For any owned leader where:**
    - Leader flag *"changeling_infiltrator_for:@Root"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`)

## Option 4 of 11: Engage in Contemplations.

Button text key: `STH_dominion_flavour.1001.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 50

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1060](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md) (`STH_dominion_flavour.1060`)

## Option 5 of 11: Engage with Member States.

Button text key: `STH_dominion_flavour.1001.d`

### Requires

The option can only be picked if:

- **For any country where:**
  - **Any one of:**
    - **Any Agreement:**
      - Agreement Preset: Dominion Member World
    - **Any Agreement:**
      - Agreement Preset: Preset Dominion Member Human

### Shows if

The option is only shown if:

- **For any country where:**
  - **Any one of:**
    - **Any Agreement:**
      - Agreement Preset: Dominion Member World
    - **Any Agreement:**
      - Agreement Preset: Preset Dominion Member Human

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

### Triggers events

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)

## Option 6 of 11: Expand the Dominion's Reach.

Button text key: `STH_dominion_flavour.1001.e`

**Tooltip:** *Attempt to bring in an inferior world into the Dominion with or without their consent.* (key `STH_dominion_flavour.1001.e.tooltip`)

### Requires

The option can only be picked if:

- **For any country where:**
  - Is Valid Dominion Target: **yes**
- **None of these:**
  - Country flag *"dom_member_target_cooldown"* is set
  - Country flag *"dominion_force_cooldown"* is set
  - **For any country where:**
    - Country flag *"dominionAccessionState"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Is Valid Dominion Target: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.4000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`)

## Option 7 of 11: Invite an ally to join the Dominion.

Button text key: `STH_dominion_flavour.1001.f`

**Tooltip:** *Invite one of our allies in a hegemony alliance to become a member of the Dominion.* (key `STH_dominion_flavour.1001.f.tooltip`)

### Shows if

The option is only shown if:

- **None of the following:**
  - **For any country where:**
    - Country flag *"dominionAccessionState"* is set
- **All of:**
  - Has Federation: **yes**
  - Is federation leader
  - **The federation:**
    - Has Federation Type: Hegemony
  - **For any federation ally where:**
    - Is AI-controlled
    - **None of these:**
      - **Any Agreement:**
        - Agreement Preset: Dominion Member World
      - **Any Agreement:**
        - Agreement Preset: Preset Dominion Member Human
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"dominionAccessionState_cooldown"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md)

### Triggers events

- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`)

## Option 8 of 11: Remove all Dominion Members from our Coalition.

Button text key: `STH_dominion_flavour.1001.h`

**Tooltip:** *The Dominion stands at the head of any alliance. Our member worlds should have no say in our coalitions. Inform any Dominion Member worlds already part of our existing coalition to leave immediately.* (key `STH_dominion_flavour.1001.h.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_onaction.550](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)

### Triggers events

- [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)

## Option 9 of 11: Replace our Scientists.

Button text key: `STH_dominion_flavour.1001.i`

**Tooltip:** *The Dominion does not stand by fools, cycling through our weaker scientists and replacing them with better quality leaders.* (key `STH_dominion_flavour.1001.i.tooltip`)

### Shows if

The option is only shown if:

- Has ascension perk **Wheat from the Chaff**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5050.md)

### Triggers events

- [We shall find scientists who can...](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5050.md) (`STH_dominion_flavour.5050`)

## Option 10 of 11: Convert Vassals to Member Worlds.

Button text key: `STH_dominion_flavour.1001.j`

**Tooltip:** *Convert one of our vassal states into a full-blown Dominion Member World.* (key `STH_dominion_flavour.1001.j.tooltip`)

### Shows if

The option is only shown if:

- **For any subject where:**
  - Is Dominion Member: **no**
  - Is Agency Country: **no**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.6070](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`)

## Option 11 of 11: Do Nothing.

Button text key: `STH_dominion_flavour.1001.z`

## Triggered By (9)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) - via option 7 "Back."
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`) - via option 6 "Back."
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md) (`STH_dominion_flavour.1060`) - via option 2 "Back."
- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1110.md) (`STH_dominion_flavour.1110`) - via option 5 "Back."
- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`) - via option 7 "Back."
- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - via option 9 "Back."
- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`) - via option 8 "Back."
- [We shall find scientists who can...](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5050.md) (`STH_dominion_flavour.5050`) - via option 4 "Back."
- [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`) - via option 7 "Back."

## Triggers (10)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`) - from option 3
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md) (`STH_dominion_flavour.1060`) - from option 4
- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1110.md) (`STH_dominion_flavour.1110`) - from option 2
- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - from option 5
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`) - from option 6
- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`) - from option 7
- [We shall find scientists who can...](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5050.md) (`STH_dominion_flavour.5050`) - from option 9
- [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`) - from option 10
- [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md) - from option 8

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) <- **this event**

## Flags set by this event

`changeling_infiltration_effect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
