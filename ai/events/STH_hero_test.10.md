# Gas Giant Transmission

- **Type:** Event
- **ID:** `STH_hero_test.10`
- **Listed in:** [Events > STH_hero_test](https://www.stnewhorizons.org/ai/events/groups/sth-hero-test.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_test&selectedEvent=STH_hero_test.10](https://www.stnewhorizons.org/events.html?namespace=STH_hero_test&selectedEvent=STH_hero_test.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_test` (faction: generic, category: misc, 175 events)
- **Title:** Gas Giant Transmission (text key `anomaly.5003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_hero_test.txt`

## Description

Finally! Well met, spacefarer! We are the Dathnak, and the planet you are orbiting is Tollok Rong - our ancestral home. It is always riveting to meet a solid, even if our last encounter with your kind was somewhat... problematic.

You have no doubt detected the radiation surges coming from our atmosphere. Tollok Rong is dying, and our species will perish unless we find a new home. We have identified a planet that would suit our physiology, but we have no means to get there. Sadly, our non-corporeal nature means we don't have much in the way of industry or technology. Will you help us?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Sulu
  - Gender: Male
  - +35 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Fleet Logistician
    - Trait: Squadron Leader
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"shaggo"*
    - Change Leader Portrait: Will Riker
    - Set leader flag *"fixPortrait"*
    - Change Background Job: Starfleet Pilot
    - Remember this as target *"charWillRiker"*

## Options (2)

1. Return
2. OK

## Option 1 of 2: Return

Button text key: `return`

### Effects

- Trigger event [STH_hero_test.1](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md)

### Triggers events

- [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md) (`STH_hero_test.1`)

## Option 2 of 2: OK

Button text key: `OK`

## Triggers (1)

Events this event fires:

- [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md) (`STH_hero_test.1`) - from option 1

## Event Chain

Part of a chain of 175 events linked by triggering. Chain start: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.10.md) (`STH_hero_test.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.10.md) (`STH_hero_test.10`) <- **this event**
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md) (`STH_hero_test.1`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.100.md) (`STH_hero_test.100`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.101.md) (`STH_hero_test.101`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.102.md) (`STH_hero_test.102`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.103.md) (`STH_hero_test.103`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.104.md) (`STH_hero_test.104`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.105.md) (`STH_hero_test.105`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.106.md) (`STH_hero_test.106`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.107.md) (`STH_hero_test.107`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.108.md) (`STH_hero_test.108`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.109.md) (`STH_hero_test.109`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.11.md) (`STH_hero_test.11`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.110.md) (`STH_hero_test.110`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.111.md) (`STH_hero_test.111`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.112.md) (`STH_hero_test.112`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.113.md) (`STH_hero_test.113`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.114.md) (`STH_hero_test.114`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.115.md) (`STH_hero_test.115`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.116.md) (`STH_hero_test.116`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.117.md) (`STH_hero_test.117`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.118.md) (`STH_hero_test.118`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.119.md) (`STH_hero_test.119`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.12.md) (`STH_hero_test.12`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.120.md) (`STH_hero_test.120`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.121.md) (`STH_hero_test.121`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.122.md) (`STH_hero_test.122`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.123.md) (`STH_hero_test.123`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.124.md) (`STH_hero_test.124`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.125.md) (`STH_hero_test.125`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.126.md) (`STH_hero_test.126`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.127.md) (`STH_hero_test.127`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.128.md) (`STH_hero_test.128`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.129.md) (`STH_hero_test.129`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.13.md) (`STH_hero_test.13`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.130.md) (`STH_hero_test.130`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.131.md) (`STH_hero_test.131`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.132.md) (`STH_hero_test.132`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.133.md) (`STH_hero_test.133`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.134.md) (`STH_hero_test.134`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.135.md) (`STH_hero_test.135`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.136.md) (`STH_hero_test.136`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.137.md) (`STH_hero_test.137`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.138.md) (`STH_hero_test.138`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.139.md) (`STH_hero_test.139`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.14.md) (`STH_hero_test.14`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.140.md) (`STH_hero_test.140`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.141.md) (`STH_hero_test.141`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.142.md) (`STH_hero_test.142`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.143.md) (`STH_hero_test.143`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.144.md) (`STH_hero_test.144`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.145.md) (`STH_hero_test.145`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.146.md) (`STH_hero_test.146`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.147.md) (`STH_hero_test.147`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.148.md) (`STH_hero_test.148`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.149.md) (`STH_hero_test.149`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.15.md) (`STH_hero_test.15`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.150.md) (`STH_hero_test.150`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.151.md) (`STH_hero_test.151`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.152.md) (`STH_hero_test.152`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.153.md) (`STH_hero_test.153`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.154.md) (`STH_hero_test.154`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.155.md) (`STH_hero_test.155`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.156.md) (`STH_hero_test.156`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.157.md) (`STH_hero_test.157`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.158.md) (`STH_hero_test.158`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.159.md) (`STH_hero_test.159`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.16.md) (`STH_hero_test.16`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.160.md) (`STH_hero_test.160`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.161.md) (`STH_hero_test.161`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.162.md) (`STH_hero_test.162`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.163.md) (`STH_hero_test.163`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.164.md) (`STH_hero_test.164`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.165.md) (`STH_hero_test.165`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.166.md) (`STH_hero_test.166`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.167.md) (`STH_hero_test.167`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.168.md) (`STH_hero_test.168`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.169.md) (`STH_hero_test.169`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.17.md) (`STH_hero_test.17`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.170.md) (`STH_hero_test.170`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.171.md) (`STH_hero_test.171`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.172.md) (`STH_hero_test.172`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.173.md) (`STH_hero_test.173`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.174.md) (`STH_hero_test.174`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.175.md) (`STH_hero_test.175`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.18.md) (`STH_hero_test.18`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.19.md) (`STH_hero_test.19`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.2.md) (`STH_hero_test.2`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.20.md) (`STH_hero_test.20`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.21.md) (`STH_hero_test.21`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.22.md) (`STH_hero_test.22`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.23.md) (`STH_hero_test.23`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.24.md) (`STH_hero_test.24`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.25.md) (`STH_hero_test.25`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.26.md) (`STH_hero_test.26`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.27.md) (`STH_hero_test.27`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.28.md) (`STH_hero_test.28`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.29.md) (`STH_hero_test.29`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.3.md) (`STH_hero_test.3`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.30.md) (`STH_hero_test.30`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.31.md) (`STH_hero_test.31`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.32.md) (`STH_hero_test.32`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.33.md) (`STH_hero_test.33`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.34.md) (`STH_hero_test.34`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.35.md) (`STH_hero_test.35`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.36.md) (`STH_hero_test.36`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.37.md) (`STH_hero_test.37`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.38.md) (`STH_hero_test.38`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.39.md) (`STH_hero_test.39`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.4.md) (`STH_hero_test.4`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.40.md) (`STH_hero_test.40`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.41.md) (`STH_hero_test.41`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.42.md) (`STH_hero_test.42`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.43.md) (`STH_hero_test.43`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.44.md) (`STH_hero_test.44`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.45.md) (`STH_hero_test.45`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.46.md) (`STH_hero_test.46`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.47.md) (`STH_hero_test.47`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.48.md) (`STH_hero_test.48`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.49.md) (`STH_hero_test.49`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.5.md) (`STH_hero_test.5`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.50.md) (`STH_hero_test.50`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.51.md) (`STH_hero_test.51`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.52.md) (`STH_hero_test.52`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.53.md) (`STH_hero_test.53`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.54.md) (`STH_hero_test.54`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.55.md) (`STH_hero_test.55`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.56.md) (`STH_hero_test.56`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.57.md) (`STH_hero_test.57`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.58.md) (`STH_hero_test.58`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.59.md) (`STH_hero_test.59`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.6.md) (`STH_hero_test.6`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.60.md) (`STH_hero_test.60`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.61.md) (`STH_hero_test.61`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.62.md) (`STH_hero_test.62`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.63.md) (`STH_hero_test.63`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.64.md) (`STH_hero_test.64`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.65.md) (`STH_hero_test.65`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.66.md) (`STH_hero_test.66`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.67.md) (`STH_hero_test.67`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.68.md) (`STH_hero_test.68`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.69.md) (`STH_hero_test.69`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.7.md) (`STH_hero_test.7`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.70.md) (`STH_hero_test.70`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.71.md) (`STH_hero_test.71`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.72.md) (`STH_hero_test.72`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.73.md) (`STH_hero_test.73`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.74.md) (`STH_hero_test.74`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.75.md) (`STH_hero_test.75`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.76.md) (`STH_hero_test.76`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.77.md) (`STH_hero_test.77`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.78.md) (`STH_hero_test.78`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.79.md) (`STH_hero_test.79`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.8.md) (`STH_hero_test.8`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.80.md) (`STH_hero_test.80`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.81.md) (`STH_hero_test.81`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.82.md) (`STH_hero_test.82`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.83.md) (`STH_hero_test.83`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.84.md) (`STH_hero_test.84`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.85.md) (`STH_hero_test.85`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.86.md) (`STH_hero_test.86`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.87.md) (`STH_hero_test.87`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.88.md) (`STH_hero_test.88`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.89.md) (`STH_hero_test.89`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.9.md) (`STH_hero_test.9`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.90.md) (`STH_hero_test.90`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.91.md) (`STH_hero_test.91`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.92.md) (`STH_hero_test.92`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.93.md) (`STH_hero_test.93`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.94.md) (`STH_hero_test.94`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.95.md) (`STH_hero_test.95`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.96.md) (`STH_hero_test.96`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.97.md) (`STH_hero_test.97`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.98.md) (`STH_hero_test.98`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.99.md) (`STH_hero_test.99`)

## Flags set by this event

`fixPortrait`, `shaggo`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
