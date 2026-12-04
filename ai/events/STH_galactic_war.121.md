# Remain Klingon

- **Type:** Event
- **ID:** `STH_galactic_war.121`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.121](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Remain Klingon (text key `STH_galactic_war.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

I am Kol of House Kor, I bring you a report that the martyr T'Kuvma has been killed by the Federation targs at the Binary Stars, reports into the High Council indicate that he gave his life in combat for the Empire. The warriors in Sto-vo-Kor will be honoured to receive his presence at the great table.

I bring news that many now feel that with the legendary Beacon of Kahless lit the only honourable thing to do is to answer its call and I will lead us to glorious victory.

## Description variant 2 of 2

I am Kol of House Kor, I have seen our forces leap in action, House T'Kuvma has caused some significant losses to the Federations meager forces, who now tremble at the thought of facing the Empire in open battle. Our warriors hearts now echo with the sounds of victory and the blood that pumps in their veins longs for the taste of more Federation lives. Now is the time to strike and bring glory to the Empire and I will lead us to this victory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:KlingonSpecies
  - Name: Kol
  - Gender: Male
  - +45 Set Age
  - +5 Skill
  - **Traits:**
    - Trait: Beacon of Kahless
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"kolLeader"*
    - Set leader flag *"leader_klingon_house_kor"*
    - Kdf Hero Recruit Message: **yes**
    - Remember this globally as target *"kolLeader"*
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is In Combat: **no**
  - Assign leader: last_created_leader
- Set country flag *"binary_stars_event_attacker"* (20 years)
- **Target "united federation of planets":**
  - Set country flag *"binary_stars_event_defender"* (20 years)
  - **Every Federation Ally:**
    - Set country flag *"binary_stars_event_defender"* (20 years)
- **Add Casus Belli:**
  - Type: Cb Binary Stars Event
  - Who: Event Target:United Federation Of Planets
  - `days = 600`
- **Pick a random country:**
  - **Where:**
    - Country flag *"house_of_tkuvma_rebellion"* is set
  - **Every Controlled Fleet:**
    - Transfer ownership to: Target "klingon empire"
  - **For every owned leader:**
    - Transfer ownership to: Target "klingon empire"
  - Establish Communications: Event Target:Klingon Empire
  - Destroy country: yes

## Options (2)

1. To War and glory.
2. Now is not the time for war.

## Option 1 of 2: To War and glory.

Button text key: `STH_galactic_war.121.a`

### Effects

- Remove global flag *"battle_of_the_binary"*
- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Binary Stars Event
  - Name: The Klingon War
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.122](https://www.stnewhorizons.org/ai/events/STH_galactic_war.122.md) after 3 days
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Committed**
    - Lose trait: **Committed**
- **If the following is true:**
  - **None of the following:**
    - **For any country where:**
      - Country flag *"klingon_house_tkuvma"* is set
- **Then do:**
  - Trigger event [STH_galactic_war.136](https://www.stnewhorizons.org/ai/events/STH_galactic_war.136.md) after 3 days

### Triggers events

- [Klingons Declare War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.122.md) (`STH_galactic_war.122`)
- [`STH_galactic_war.136`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.136.md)

## Option 2 of 2: Now is not the time for war.

Button text key: `STH_galactic_war.121.b`

### Effects

- Gain Unity -200, Influence -300
- Remove global flag *"battle_of_the_binary"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.123](https://www.stnewhorizons.org/ai/events/STH_galactic_war.123.md) after 3 days
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Committed**
    - Lose trait: **Committed**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Klingons Back Down](https://www.stnewhorizons.org/ai/events/STH_galactic_war.123.md) (`STH_galactic_war.123`)

## Triggered By (4)

Events that fire this event:

- [Fleets flock to T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) (`STH_galactic_war.115`) - via option 1 "Remain Klingon."
- [`STH_galactic_war.116`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.116.md) - via its own effects (not a specific option)
- [`STH_galactic_war.117`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.117.md) - via its own effects (not a specific option)
- [`STH_galactic_war.119`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.119.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Klingons Declare War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.122.md) (`STH_galactic_war.122`) - from option 1
- [Klingons Back Down](https://www.stnewhorizons.org/ai/events/STH_galactic_war.123.md) (`STH_galactic_war.123`) - from option 2
- [`STH_galactic_war.136`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.136.md) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`)
- depth 4: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`)
- depth 5: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) (`STH_galactic_war.128`)
- depth 6: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) (`STH_galactic_war.129`)
- depth 7: [Fleets flock to T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) (`STH_galactic_war.115`)
- depth 8: [Remain Klingon](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) (`STH_galactic_war.121`) <- **this event**

## Flags set by this event

`binary_stars_event_attacker`, `binary_stars_event_defender`, `kolLeader`, `leader_klingon_house_kor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
