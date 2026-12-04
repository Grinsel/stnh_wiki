# Raiders Detected approaching \[raiding_target_planet.GetName\]

- **Type:** Event
- **ID:** `STH_pirate.22`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.22](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Raiders Detected approaching \[raiding_target_planet.GetName\] (text key `STH_pirate.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_pirate_events.txt`

## Description (9 variants)

The event text has 9 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 9

We come to seize your profits, so hand over your Latinum and we may just leave your world able to continue trading!

## Description variant 2 of 9

Greetings \[Root.GetName\] you face the mighty Orion Syndicate, we offer you two choices, hand over the wealth of this system or we shall take them by force.

## Description variant 3 of 9

Thisss is the Gorn, we offer you a simple choice handover your wealthhh or we shall take it for ourselvesss. Our hatchlingsss are eager for you to reject our offer.

## Description variant 4 of 9

You have the honour of being marked out as worthy prey for one of our hunting parties, you have the chance to handover the wealth of this system or let the hunt begin.

## Description variant 5 of 9

You are the unlucky target of \[raiding_leader.GetName\] and we come for what is ours by conquest! So handover your treasures or be prepared for us to take them by force.

## Description variant 6 of 9

This is \[raiding_leader.GetName\], we come here to take your treasures, you can give them to us, or we take them from you!

## Description variant 7 of 9

The Kazon have always been free to take what we want, and we want your wealth and technology... so hand it over to us or face the consequences.

## Description variant 8 of 9

You are being raided by the Pirate Lord \[raiding_leader.GetName\], surrender your resources or we shall take them by force.

## Description variant 9 of 9

You are being raided by the Pirate Lord \[raiding_leader.GetName\], surrender your resources or we shall take them by force.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"raiding_country_overlord"* is set
  - Remember this as target *"raiding_overlord"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this as target *"raiding_leader"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
  - Remember this as target *"raiding_target_planet"*
  - **The planet:**
    - Set Carrier Flag: Raiding Target Planet

## Options (3)

1. What do you want from us?
2. Battle Stations.
3. You win, take what you want.

## Option 1 of 3: What do you want from us?

Button text key: `STH_pirate.22.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We come to raid your planet, you can surrender it peacefully or we can take it by force.

## Option 2 of 3: Battle Stations.

Button text key: `STH_pirate.22.c`

### Effects

- Trigger event [STH_pirate.25](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) after 7 days (random delay up to 2 days)
- ***Behind the scenes:***
  - **Target "raiding overlord":**
    - Trigger event [STH_pirate.24](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10)** if
  - Is Significant Country: OR Is Top Tier Country:

### Triggers events

- [Raid Target willing to fight](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) (`STH_pirate.24`)
- [System under raiding attack](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) (`STH_pirate.25`)

## Option 3 of 3: You win, take what you want.

Button text key: `STH_pirate.22.d`

### Requires

The option can only be picked if:

- Has Latinum: Amount: more than 199
- Has Minerals: Amount: more than 4999
- Has Luxuries: Amount: more than 149
- Has Alloys: Amount: more than 5499
- Has Food: Amount: more than 5999
- Has Dilithium: Amount: more than 299

### Effects

- Gain Latinum -200, Minerals -5000, Luxuries -150, Alloys -5500, Food -6000, Dilithium -300
- **Add Casus Belli:**
  - Type: Cb Pirate Raid Revenge
  - Who: Event Target:Raiding Overlord
  - `days = 360`
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*
- ***Behind the scenes:***
  - **Target "raiding overlord":**
    - Trigger event [STH_pirate.23](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) after 3 days
    - Remove country flag *"raiding_country_overlord"*

### Triggers events

- [Raid Target Surrenders](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) (`STH_pirate.23`)

## Triggered By (1)

Events that fire this event:

- [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`) - via option 3 "Plunder \[raiding_country_target_1.GetName\].", option 4 "Raid \[raiding_country_target_2.GetName\].", option 5 "Pirate \[raiding_country_target_3.GetName\].", option 6 "Loot \[raiding_country_target_4.GetName\]."

## Triggers (3)

Events this event fires:

- [Raid Target Surrenders](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) (`STH_pirate.23`) - from option 3
- [Raid Target willing to fight](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) (`STH_pirate.24`) - from option 2
- [System under raiding attack](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) (`STH_pirate.25`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md)
- depth 1: [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`)
- depth 2: [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`) <- **this event**
- depth 3: [Raid Target Surrenders](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) (`STH_pirate.23`)
- depth 3: [Raid Target willing to fight](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) (`STH_pirate.24`)
- depth 3: [System under raiding attack](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) (`STH_pirate.25`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
