# Our raiders grow restless

- **Type:** Event
- **ID:** `STH_pirate.21`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.21](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Our raiders grow restless (text key `STH_pirate.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_pirate_events.txt`

## Description (9 variants)

The event text has 9 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 9

Our Marauders grow eager to obtain profit and salvage via a raid on an unsuspecting foe, remember if we need justification, Rule 202: The justification for profit is profit! We have drawn up a list of potential targets for review.

## Description variant 2 of 9

The Orion Syndicate grows restless to extend its reach across the criminal underworld with a raid against an unsuspecting world, seeking plunder and potential slaves to sell onwards.

## Description variant 3 of 9

Our young grow restless for fresh meatsss and a chance to spread the limbsss with a raid against a target that is ripe for an attack. Who should we targetsss?

## Description variant 4 of 9

It is time for a new hunt as our hunters grow bored of our current targets, we have provided a list of worthy prey. Select a worthwhile target and let a hunt begin.

## Description variant 5 of 9

Our raiders are eager to stretch their claws and dig them into a new target, there is plunder and prizes to be won. We should select a target and let the raiding begin.

## Description variant 6 of 9

Our fighters grow tired of fighting amongst themselves and when Nausicaan's grow bored, our foes should grow scared. Let us raid and pillage and be grateful that we sought permission.

## Description variant 7 of 9

The Majes tire of fighting amongst themselves and demand the chance to seek a target to raid and increase their own wealth and prestige. Select a suitable target and let the raid begin.

## Description variant 8 of 9

Our mercenary's hunger for a taste of plunder. Commission a raid against a neighboring world to seize its wealth for our own.

## Description variant 9 of 9

It is time to let our raiders lose and attack an unsuspecting target, bringing us loot and plunder. Select a target to begin the raid.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - Remember this as target *"raiding_leader"*
- **Random Relation:**
  - **Where:**
    - **Not:** Country flag *"raiding_country_target_cooldown"* is set
    - Is Minor Country: **no**
    - Is not an Assimilator
    - Owned planets: more than 2
  - Remember this as target *"raiding_country_target_1"*
- **Random Relation:**
  - **Where:**
    - Is not an Assimilator
    - **None of these:**
      - Country flag *"raiding_country_target_cooldown"* is set
      - Is the same as Target "raiding country target 1"
    - Is Minor Country: **no**
    - Owned planets: more than 2
  - Remember this as target *"raiding_country_target_2"*
- **Random Relation:**
  - **Where:**
    - Is not an Assimilator
    - **None of these:**
      - Country flag *"raiding_country_target_cooldown"* is set
      - Is the same as Target "raiding country target 1"
      - Is the same as Target "raiding country target 2"
    - Is Minor Country: **no**
    - Owned planets: more than 2
  - Remember this as target *"raiding_country_target_3"*
- **Random Relation:**
  - **Where:**
    - Is not an Assimilator
    - **None of these:**
      - Country flag *"raiding_country_target_cooldown"* is set
      - Is the same as Target "raiding country target 1"
      - Is the same as Target "raiding country target 2"
      - Is the same as Target "raiding country target 3"
    - Is Minor Country: **no**
    - Owned planets: more than 2
  - Remember this as target *"raiding_country_target_4"*

## Options (8)

1. What is a raid?
2. What are the risks?
3. Plunder \[raiding_country_target_1.GetName\].
4. Raid \[raiding_country_target_2.GetName\].
5. Pirate \[raiding_country_target_3.GetName\].
6. Loot \[raiding_country_target_4.GetName\].
7. Refresh list.
8. Cancel the Raid.

## Option 1 of 8: What is a raid?

Button text key: `STH_pirate.21.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We commission a group of privateers to attack another empires planet, should they make it to the planet's surface they will obtain resources from that world.

## Option 2 of 8: What are the risks?

Button text key: `STH_pirate.21.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** There is always the risk that our target will discover that we targetted them and strike back at us.

## Option 3 of 8: Plunder \[raiding_country_target_1.GetName\].

Button text key: `STH_pirate.21.c`

### Requires

The option can only be picked if:

- Has Latinum: Amount: more than 49

### Shows if

The option is only shown if:

- Target "raiding country target 1" exists

### Effects

- Gain Latinum -50
- Set country flag *"raiding_country_overlord"* (100 days)
- **Add Casus Belli:**
  - Type: Cb Pirate Raid
  - Who: Event Target:Raiding Country Target 1
  - `days = 600`
- **Target "raiding country target 1":**
  - Set country flag *"raiding_country_target_cooldown"* (600 days)
  - Set country flag *"raiding_country_target"* (100 days)
  - Trigger event [STH_pirate.22](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) after 4 days

### Triggers events

- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)

### Flags set

`raiding_country_overlord`, `raiding_country_target`, `raiding_country_target_cooldown`

## Option 4 of 8: Raid \[raiding_country_target_2.GetName\].

Button text key: `STH_pirate.21.d`

### Requires

The option can only be picked if:

- Has Latinum: Amount: more than 49

### Shows if

The option is only shown if:

- Target "raiding country target 2" exists

### Effects

- Gain Latinum -50
- Set country flag *"raiding_country_overlord"* (100 days)
- **Add Casus Belli:**
  - Type: Cb Pirate Raid
  - Who: Event Target:Raiding Country Target 2
  - `days = 600`
- **Target "raiding country target 2":**
  - Set country flag *"raiding_country_target_cooldown"* (600 days)
  - Set country flag *"raiding_country_target"* (100 days)
  - Trigger event [STH_pirate.22](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) after 4 days

### Triggers events

- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)

### Flags set

`raiding_country_overlord`, `raiding_country_target`, `raiding_country_target_cooldown`

## Option 5 of 8: Pirate \[raiding_country_target_3.GetName\].

Button text key: `STH_pirate.21.e`

### Requires

The option can only be picked if:

- Has Latinum: Amount: more than 49

### Shows if

The option is only shown if:

- Target "raiding country target 3" exists

### Effects

- Gain Latinum -50
- Set country flag *"raiding_country_overlord"* (100 days)
- **Add Casus Belli:**
  - Type: Cb Pirate Raid
  - Who: Event Target:Raiding Country Target 3
  - `days = 600`
- **Target "raiding country target 3":**
  - Set country flag *"raiding_country_target_cooldown"* (600 days)
  - Set country flag *"raiding_country_target"* (100 days)
  - Trigger event [STH_pirate.22](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) after 4 days

### Triggers events

- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)

### Flags set

`raiding_country_overlord`, `raiding_country_target`, `raiding_country_target_cooldown`

## Option 6 of 8: Loot \[raiding_country_target_4.GetName\].

Button text key: `STH_pirate.21.f`

### Requires

The option can only be picked if:

- Has Latinum: Amount: more than 49

### Shows if

The option is only shown if:

- Target "raiding country target 4" exists

### Effects

- Gain Latinum -50
- Set country flag *"raiding_country_overlord"* (100 days)
- **Add Casus Belli:**
  - Type: Cb Pirate Raid
  - Who: Event Target:Raiding Country Target 4
  - `days = 600`
- **Target "raiding country target 4":**
  - Set country flag *"raiding_country_target_cooldown"* (600 days)
  - Set country flag *"raiding_country_target"* (100 days)
  - Trigger event [STH_pirate.22](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) after 4 days

### Triggers events

- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)

### Flags set

`raiding_country_overlord`, `raiding_country_target`, `raiding_country_target_cooldown`

## Option 7 of 8: Refresh list.

Button text key: `STH_klingon_mechanics.1020.a`

### Effects

- Trigger event [STH_pirate.21](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md)

### Triggers events

- [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`)

## Option 8 of 8: Cancel the Raid.

Button text key: `STH_pirate.21.z`

### Effects

- Set country flag *"raiding_country_cooldown"* (2000 days)

### Flags set

`raiding_country_cooldown`

## Triggered By (2)

Events that fire this event:

- [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md) - via its own effects (not a specific option)
- [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`) - via option 7 "Refresh list."

## Triggers (2)

Events this event fires:

- [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`) - from option 7
- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`) - from option 3, option 4, option 5, option 6

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md)
- depth 1: [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`) <- **this event**
- depth 2: [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)
- depth 3: [Raid Target Surrenders](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) (`STH_pirate.23`)
- depth 3: [Raid Target willing to fight](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) (`STH_pirate.24`)
- depth 3: [System under raiding attack](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) (`STH_pirate.25`)

## Flags set by this event

`raiding_country_cooldown`, `raiding_country_overlord`, `raiding_country_target`, `raiding_country_target_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
