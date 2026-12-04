# Nemesis - Battle at \[nemesis_battle.GetName\]

- **Type:** Event
- **ID:** `STH_nemesis.47`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.47](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Nemesis - Battle at \[nemesis_battle.GetName\] (text key `STH_nemesis.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nemesisBattle` ([image](https://www.stnewhorizons.org/pictures/nemesisBattle.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

As \[nemesis_ship.GetName\] approaches the coordinates at \[nemesis_battle.GetName\] the astrometrical display flickers ominously, seeking clarity on the situation the communications officer explains that they are approaching a naturally occuring sensor blind spot and that should clear shortly. Spotting the danger quickly \[nemesis_leader.GetName\] calls out for Red Alert, shortly before torpedoes hammer into the ships hull. The Scimitar has tracked them and having had the chance to call for backup whilst the CO was rescued bears down on the \[Root.GetName\] vessels weapons raised and ready to destroy all that stand in its way.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_battle_flag"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Nemesis Battle
  - Remember this as target *"nemesis_battle"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nemesis_ship"* is set
  - Remember this as target *"nemesis_ship"*
- **Pick a random country:**
  - **Where:**
    - Species class is **Humanoid**
  - **Owner Species:**
    - Remember this as target *"remanrebelSpecies"*
- **Create a new country:**
  - Name: Shinzon'S Rebellion
  - Ship Prefix: IRW
  - Type: Pirate
  - Species: Event Target:RemanrebelSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan1.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - green
      - black
      - null
      - null
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"reman_rebellion_country"*
  - Remember this globally as target *"reman_rebellion_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - Establish Communications No Message: Root.Owner
  - **Copy Techs From:**
    - **Target:** event_target:romulan_star_empire
  - Add Global Ship Design: Reman Scimitar
- Spawn Scimitar Fleet 1: **yes**
- Spawn Scimitar Fleet 2: **yes**

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_nemesis.47.a`

### Effects

- Trigger event [STH_nemesis.49](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) after 2 days

### Triggers events

- [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`)

## Triggered By (1)

Events that fire this event:

- [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md)
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md) (`STH_nemesis.47`) <- **this event**
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md) (`STH_nemesis.48`)
- depth 2: [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`)

## Flags set by this event

`nemesis_battle_flag`, `reman_rebellion_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
