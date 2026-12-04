# Special Project Completed

- **Type:** Event
- **ID:** `STH_minor_anomaly.502`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.502](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.502)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

The ship in orbit around \[From.From.From.GetName\] seems to have been crippled, and our away team was nearly killed by the maddened crew apparently responsible. After a quick escape, they found a small group deep in the ship with an apparent cure for the contagious illness. The aliens seem to need our help to restore life support to disperse it before the ship is completely destroyed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**
  - **The owner:**
    - Remember this as target *"MyCountry"*
  - **The source (4th level):**
    - Remove planet flag *"derelict_ship_planet"*
    - **Closest System:**
      - **Where:**
        - space_owner exists
        - **Space Owner:**
          - Is a normal country
          - **None of these:**
            - Is the same as Target "MyCountry"
            - Has Established Contact: Event Target:MyCountry
      - +10 Min Steps
      - **Space Owner:**
        - Remember this as target *"contact_empire"*

## Options (2)

1. Help them.
2. Let them perish.

## Option 1 of 2: Help them.

Button text key: `STH_minor_anomaly.502.a`

**Tooltip:** *Establish contact with the aliens.* (key `STH_minor_anomaly.502.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Target "contact empire":**
    - **Set Timed Relation Flag:**
      - Flag: No Coms
      - Who: Event Target:MyCountry
      - `days = 90`
    - Apply opinion modifier *"opinion_crew_saved"* towards Target "MyCountry"
  - **The owner:**
    - Set country flag *"day_0"* (7 days)
    - Establish Communications: Event Target:Contact Empire
    - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md) after 1 days
  - **The source (3rd level):**
    - Destroy Ambient Object: This

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)

### Flags set

`day_0`

## Option 2 of 2: Let them perish.

Button text key: `STH_minor_anomaly.502.b`

### Effects

- ***Behind the scenes:***
  - **The source (3rd level):**
    - Destroy Ambient Object: This

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`) <- **this event**
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4016.md) (`anomaly.4016`)
- depth 3: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4017.md) (`anomaly.4017`)
- depth 2: [New Contact](https://www.stnewhorizons.org/ai/events/STH_operation.2551.md) (`STH_operation.2551`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 2: [Harsh Words from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) (`STH_prodigy.123`)
- depth 2: [A message of Peace from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) (`STH_prodigy.125`)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`)
- depth 2: [`action.40`](https://www.stnewhorizons.org/ai/events/action.40.md)
- depth 2: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.4012.md) (`anomaly.4012`)
- depth 2: [`fallen_empires.10`](https://www.stnewhorizons.org/ai/events/fallen_empires.10.md)
- depth 2: [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md)
- depth 2: [`fallen_empires_awakening.2001`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2001.md)
- depth 2: [`fallen_empires_awakening.3`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.3.md)
- depth 2: [`first_contact.1050`](https://www.stnewhorizons.org/ai/events/first_contact.1050.md)
- depth 2: [`first_contact_critters.1000`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1000.md)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/preftl.1111.md) (`preftl.1111`)
- depth 3: [First Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) (`STH_warpcapable.2`)
- depth 3: [First Contact](https://www.stnewhorizons.org/ai/events/action.100.md) (`action.100`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 3: [Fleets compromised by the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) (`STH_prodigy.11`)
- depth 3: [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`)
- depth 3: [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md)
- depth 3: [`STH_prodigy.126`](https://www.stnewhorizons.org/ai/events/STH_prodigy.126.md)
- depth 3: [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md)
- depth 3: [Communications Established](https://www.stnewhorizons.org/ai/events/action.13.md) (`action.13`)
- depth 3: [`STH_fix.123`](https://www.stnewhorizons.org/ai/events/STH_fix.123.md)
- depth 3: [Sleepers Awake](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2.md) (`fallen_empires_awakening.2`)
- depth 3: [\[outraged_FE.GetName\]](https://www.stnewhorizons.org/ai/events/planet_destruction.610.md) (`planet_destruction.610`)
- depth 3: [`fallen_empires_awakening.10`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.10.md)
- depth 3: [`first_contact_critters.1001`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1001.md)
- depth 4: [`STH_first_contact.1000`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1000.md)
- depth 4: [`STH_warpcapable.1`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.1.md)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 4: [Ships fall prey to the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.12.md) (`STH_prodigy.12`)
- depth 4: [The Protostar is safe](https://www.stnewhorizons.org/ai/events/STH_prodigy.121.md) (`STH_prodigy.121`)
- depth 4: [The Protostar has been destroyed](https://www.stnewhorizons.org/ai/events/STH_prodigy.122.md) (`STH_prodigy.122`)
- depth 4: [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)
- depth 4: [Second Contact Mission](https://www.stnewhorizons.org/ai/events/STH_militaryship.201.md) (`STH_militaryship.201`)
- depth 4: [The Qomar join the Galaxy](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2000.md) (`fallen_empires_awakening.2000`)
- depth 5: [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- depth 5: [Protostar Explodes](https://www.stnewhorizons.org/ai/events/STH_prodigy.8.md) (`STH_prodigy.8`)
- depth 6: [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`)
- depth 6: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`)
- depth 7: [`STH_prodigy.1`](https://www.stnewhorizons.org/ai/events/STH_prodigy.1.md)
- depth 7: [`STH_prodigy.200`](https://www.stnewhorizons.org/ai/events/STH_prodigy.200.md)
- depth 7: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`)
- depth 8: [USS Protostar Survives Proto-Warp jump](https://www.stnewhorizons.org/ai/events/STH_prodigy.2.md) (`STH_prodigy.2`)
- depth 8: [USS Protostar Destroyed](https://www.stnewhorizons.org/ai/events/STH_prodigy.3.md) (`STH_prodigy.3`)
- depth 8: [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`)
- depth 9: [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`)
- depth 10: [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.24.md) (`STH_prodigy.24`)
- depth 10: [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) (`STH_prodigy.25`)
- depth 10: [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.26.md) (`STH_prodigy.26`)
- depth 11: [Prodigy Begins!](https://www.stnewhorizons.org/ai/events/STH_prodigy.30.md) (`STH_prodigy.30`)
- depth 11: [Prodigy Ends!](https://www.stnewhorizons.org/ai/events/STH_prodigy.31.md) (`STH_prodigy.31`)

## Flags set by this event

`day_0`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
