# Lost in Space

- **Type:** Event
- **ID:** `STH_minor_anomaly.500`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.500](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.500)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Lost in Space (text key `STH_minor_anomaly.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_derelict_ship` ([image](https://www.stnewhorizons.org/pictures/derelict_ship.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

The signal we intercepted was a distress call from a ship in orbit around \[From.GetName\]. The ship is not giving off any heat signatures and seems to be drifting. A Special Project has been issued to investigate what has happened to the crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 15 days

## Options (2)

1. Intriguing.
2. We don't have time for this.

## Option 1 of 2: Intriguing.

Button text key: `INTRIGUING`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Carrier Flag: Derelict Ship Planet
  - **Create Ambient Object:**
    - Type: Derelict Ship
    - Location: From
  - **Last Created Ambient Object:**
    - Remember this as target *"DerelictShipLocation"*
- ***Behind the scenes:***
  - **Target "DerelictShipLocation":**
    - **Enable special project:**
      - Name: Derelict Ship
      - Owner: Root
      - Location: This

## Option 2 of 2: We don't have time for this.

Button text key: `NOTIME`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`) <- **this event**
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Cell Cells](https://www.stnewhorizons.org/ai/events/anomaly.115.md) (`anomaly.115`)
- depth 2: [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.120.md) (`anomaly.120`)
- depth 2: [Abandoned Amusement Park](https://www.stnewhorizons.org/ai/events/anomaly.135.md) (`anomaly.135`)
- depth 2: [Misty Shores](https://www.stnewhorizons.org/ai/events/anomaly.195.md) (`anomaly.195`)
- depth 2: [Geothermal](https://www.stnewhorizons.org/ai/events/anomaly.200.md) (`anomaly.200`)
- depth 2: [Lightshow](https://www.stnewhorizons.org/ai/events/anomaly.235.md) (`anomaly.235`)
- depth 2: [Derelict Shipyard](https://www.stnewhorizons.org/ai/events/anomaly.25.md) (`anomaly.25`)
- depth 2: [A Whiff of Something](https://www.stnewhorizons.org/ai/events/anomaly.250.md) (`anomaly.250`)
- depth 2: [Signs of Battle](https://www.stnewhorizons.org/ai/events/anomaly.2530.md) (`anomaly.2530`)
- depth 2: [Alien Mural](https://www.stnewhorizons.org/ai/events/anomaly.2540.md) (`anomaly.2540`)
- depth 2: [Apocalypse Past](https://www.stnewhorizons.org/ai/events/anomaly.255.md) (`anomaly.255`)
- depth 2: [Automated Shipyard](https://www.stnewhorizons.org/ai/events/anomaly.2550.md) (`anomaly.2550`)
- depth 2: [Mineral Factorial](https://www.stnewhorizons.org/ai/events/anomaly.260.md) (`anomaly.260`)
- depth 2: [Alien Drag Racing](https://www.stnewhorizons.org/ai/events/anomaly.265.md) (`anomaly.265`)
- depth 2: [Fender Bender](https://www.stnewhorizons.org/ai/events/anomaly.270.md) (`anomaly.270`)
- depth 2: [Abandoned Thrusting](https://www.stnewhorizons.org/ai/events/anomaly.275.md) (`anomaly.275`)
- depth 2: [Up is Down](https://www.stnewhorizons.org/ai/events/anomaly.295.md) (`anomaly.295`)
- depth 2: [Junkyard](https://www.stnewhorizons.org/ai/events/anomaly.30.md) (`anomaly.30`)
- depth 2: [Gilded Cage](https://www.stnewhorizons.org/ai/events/anomaly.3005.md) (`anomaly.3005`)
- depth 2: [Crystal Codex](https://www.stnewhorizons.org/ai/events/anomaly.3010.md) (`anomaly.3010`)
- depth 2: [Alien Barracks](https://www.stnewhorizons.org/ai/events/anomaly.3015.md) (`anomaly.3015`)
- depth 2: [Ancient Automata](https://www.stnewhorizons.org/ai/events/anomaly.3025.md) (`anomaly.3025`)
- depth 2: [Hard Shoulder](https://www.stnewhorizons.org/ai/events/anomaly.3030.md) (`anomaly.3030`)
- depth 2: [Abandoned Cargo Pod](https://www.stnewhorizons.org/ai/events/anomaly.305.md) (`anomaly.305`)
- depth 2: [Grinding Lattice](https://www.stnewhorizons.org/ai/events/anomaly.3050.md) (`anomaly.3050`)
- depth 2: [Head in the Sand](https://www.stnewhorizons.org/ai/events/anomaly.3060.md) (`anomaly.3060`)
- depth 2: [Toy Factory](https://www.stnewhorizons.org/ai/events/anomaly.3080.md) (`anomaly.3080`)
- depth 2: [Social Experiment](https://www.stnewhorizons.org/ai/events/anomaly.310.md) (`anomaly.310`)
- depth 2: [Aerostat Colonies](https://www.stnewhorizons.org/ai/events/anomaly.315.md) (`anomaly.315`)
- depth 2: [Debris Field](https://www.stnewhorizons.org/ai/events/anomaly.320.md) (`anomaly.320`)
- depth 2: [Crushed Cruiser](https://www.stnewhorizons.org/ai/events/anomaly.325.md) (`anomaly.325`)
- depth 2: [Crashed Scout Craft](https://www.stnewhorizons.org/ai/events/anomaly.35.md) (`anomaly.35`)
- depth 2: [Automated Mining Base](https://www.stnewhorizons.org/ai/events/anomaly.40.md) (`anomaly.40`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 2: [Lost in Space](https://www.stnewhorizons.org/ai/events/anomaly.4010.md) (`anomaly.4010`)
- depth 2: [The Final Rest](https://www.stnewhorizons.org/ai/events/anomaly.4015.md) (`anomaly.4015`)
- depth 2: [Leviathan Down](https://www.stnewhorizons.org/ai/events/anomaly.4020.md) (`anomaly.4020`)
- depth 2: [The Servants of Sand](https://www.stnewhorizons.org/ai/events/anomaly.4030.md) (`anomaly.4030`)
- depth 2: [Mining Your Own Business](https://www.stnewhorizons.org/ai/events/anomaly.4065.md) (`anomaly.4065`)
- depth 2: [Abandoned Sensor Array](https://www.stnewhorizons.org/ai/events/anomaly.4080.md) (`anomaly.4080`)
- depth 2: [Adrift](https://www.stnewhorizons.org/ai/events/anomaly.4085.md) (`anomaly.4085`)
- depth 2: [The Fumes Lie Thick](https://www.stnewhorizons.org/ai/events/anomaly.4105.md) (`anomaly.4105`)
- depth 2: [Teachings of Settlers](https://www.stnewhorizons.org/ai/events/anomaly.4135.md) (`anomaly.4135`)
- depth 2: [Teachings of Explorers](https://www.stnewhorizons.org/ai/events/anomaly.4140.md) (`anomaly.4140`)
- depth 2: [Teachings of Traders](https://www.stnewhorizons.org/ai/events/anomaly.4150.md) (`anomaly.4150`)
- depth 2: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`)
- depth 2: [Pirate Treasure](https://www.stnewhorizons.org/ai/events/anomaly.5.md) (`anomaly.5`)
- depth 2: [Mummified Pilot](https://www.stnewhorizons.org/ai/events/anomaly.625.md) (`anomaly.625`)
- depth 2: [Ancient Life Pod](https://www.stnewhorizons.org/ai/events/anomaly.630.md) (`anomaly.630`)
- depth 2: [Alien Writing](https://www.stnewhorizons.org/ai/events/anomaly.635.md) (`anomaly.635`)
- depth 2: [Crashed Ore Freighter](https://www.stnewhorizons.org/ai/events/anomaly.65.md) (`anomaly.65`)
- depth 2: [Solar Sailer](https://www.stnewhorizons.org/ai/events/anomaly.650.md) (`anomaly.650`)
- depth 2: [Glancing Hit](https://www.stnewhorizons.org/ai/events/anomaly.655.md) (`anomaly.655`)
- depth 2: [Towed Asteroid](https://www.stnewhorizons.org/ai/events/anomaly.660.md) (`anomaly.660`)
- depth 2: [Nuclear Devastation](https://www.stnewhorizons.org/ai/events/anomaly.670.md) (`anomaly.670`)
- depth 2: [Runaway Greenhouse Effect](https://www.stnewhorizons.org/ai/events/anomaly.685.md) (`anomaly.685`)
- depth 2: [Ammonia Biosphere](https://www.stnewhorizons.org/ai/events/anomaly.690.md) (`anomaly.690`)
- depth 2: [Ancient Survey Marker](https://www.stnewhorizons.org/ai/events/anomaly.705.md) (`anomaly.705`)
- depth 2: [Important to Someone Else](https://www.stnewhorizons.org/ai/events/anomaly.95.md) (`anomaly.95`)
- depth 2: [Critical Failure](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) (`anomaly_failure.4012`)
- depth 3: [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.121.md) (`anomaly.121`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 3: [`anomaly.4018`](https://www.stnewhorizons.org/ai/events/anomaly.4018.md)
- depth 3: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`)
- depth 3: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4159.md) (`anomaly.4159`)
- depth 3: [Special Project Failed](https://www.stnewhorizons.org/ai/events/anomaly_failure.4011.md) (`anomaly_failure.4011`)
- depth 4: [Weapons Target Range](https://www.stnewhorizons.org/ai/events/anomaly.50.md) (`anomaly.50`)
- depth 4: [What Music They Make](https://www.stnewhorizons.org/ai/events/anomaly.145.md) (`anomaly.145`)
- depth 4: [Wooden Hegemony](https://www.stnewhorizons.org/ai/events/anomaly.3055.md) (`anomaly.3055`)
- depth 4: [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4100.md) (`anomaly.4100`)
- depth 4: [Lurking in the Dark](https://www.stnewhorizons.org/ai/events/anomaly.4115.md) (`anomaly.4115`)
- depth 4: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4160.md) (`anomaly.4160`)
- depth 4: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4161.md) (`anomaly.4161`)
- depth 4: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4162.md) (`anomaly.4162`)
- depth 4: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4163.md) (`anomaly.4163`)
- depth 5: [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4103.md) (`anomaly.4103`)
- depth 5: [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4104.md) (`anomaly.4104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
