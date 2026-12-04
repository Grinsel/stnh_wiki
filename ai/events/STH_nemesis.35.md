# Urgent Message from Romulus

- **Type:** Event
- **ID:** `STH_nemesis.35`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.35](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Urgent Message from Romulus (text key `STH_nemesis.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

We have been approached by our contacts within the Romulan Star Empire. It appears there has been a Coup d'état within the Star Empire beginning with the elimination of the previous Praetor and most of former senate. The new government appears to be closely linked to the Reman's, an elusive caste within the Romulan empire. The spokesperson for the new regime, a high ranking Senator named Tal'Aura has specifically requested we send a delegation to meet with the new leadership, a Romulan named Shinzon, and he has asked that we send \[nemesis_leader.GetName\] in exchange the Romulans promise a lucrative future.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Romulus
  - Remember this as target *"romulus_destination"*
- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"jeanlucPicard"* is set
    - Is Stnh Commander: **yes**
- **Then do:**
  - Set country flag *"nemesis_picard"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"jeanlucPicard"* is set
      - Is Stnh Commander: **yes**
    - Set leader flag *"nemesis_leader"*
    - Remember this globally as target *"nemesis_leader"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Is Hero: **yes**
    - Is Stnh Commander: **yes**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Hero: **yes**
      - Is Stnh Commander: **yes**
    - Set leader flag *"nemesis_leader"*
    - Remember this globally as target *"nemesis_leader"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Has Total Skill: more than 4
    - Is Stnh Commander: **yes**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Has Total Skill: more than 4
      - Is Stnh Commander: **yes**
    - Set leader flag *"nemesis_leader"*
    - Remember this globally as target *"nemesis_leader"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Is Stnh Commander: **yes**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Set leader flag *"nemesis_leader"*
    - Remember this globally as target *"nemesis_leader"*

## Options (5)

1. What happened on Romulus?
2. What do we know about the new regime?
3. What have they asked?
4. Agree to the mission.
5. Reject the mission.

## Option 1 of 5: What happened on Romulus?

Button text key: `STH_nemesis.35.a`

### Effects

- **Response text:** As so often occurs within the halls of the senate a major change of leadership has occurred and it appears this one wants to open discussions with us.
- *Dialog only - no gameplay effects*

## Option 2 of 5: What do we know about the new regime?

Button text key: `STH_nemesis.35.b`

### Effects

- **Response text:** We know very little about the new leaders of the empire. It seems their new leader is a former war hero named Shinzon and is backed by a small section of the military and the Reman warrior caste.
- *Dialog only - no gameplay effects*

## Option 3 of 5: What have they asked?

Button text key: `STH_nemesis.35.c`

### Effects

- **Response text:** Tal'Aura has specifically requested the mission be lead by \[nemesis_leader.GetName\], we are not sure why.
- *Dialog only - no gameplay effects*

## Option 4 of 5: Agree to the mission.

Button text key: `STH_nemesis.35.d`

### Effects

- **Response text:** You get all the good missions \[nemesis_leader.GetName\].
- Medium Fixed Unity Reward: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - End Rivalry: Event Target:Sth Nemesis Target Country
  - Apply opinion modifier *"opinion_trust"* towards Target "sth nemesis target country"
  - **Set Closed Borders:**
    - Who: Event Target:Sth Nemesis Target Country
    - Status: **no**
    - +900 Forced
- **Begin event chain:**
  - Event Chain: Sth Nemesis Chain
- **Enable special project:**
  - Name: Diplomatic Mission to Romulus
  - Location: Event Target:Romulus Destination
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nemesis_leader"* is set
  - Gain trait: **Leading a diplomatic mission**
  - **The fleet:**
    - Remember this globally as target *"nemesis_fleet"*

## Option 5 of 5: Reject the mission.

Button text key: `STH_nemesis.35.e`

### Effects

- **Response text:** We shall notify Tal'Aura.
- Trigger event [STH_nemesis.100](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) after 4 days

### Triggers events

- [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`)

## Triggered By (1)

Events that fire this event:

- [`STH_nemesis.34`](https://www.stnewhorizons.org/ai/events/STH_nemesis.34.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`)
- depth 6: [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
- depth 7: [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`)
- depth 8: [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sth_nemesis_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_romulanCapital`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (4):** [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`), [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.50.md) (`STH_nemesis.50`), [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`), [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`)

## Flags set by this event

`nemesis_leader`, `nemesis_picard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
