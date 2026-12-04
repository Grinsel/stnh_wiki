# Veiled Tunnel

- **Type:** Event
- **ID:** `enclave.100`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.100](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.100)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Veiled Tunnel (text key `enclave.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_shroud_tunnel` ([image](https://www.stnewhorizons.org/pictures/shroud_tunnel.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Something waits in the \[From.GetName\] system: a veiled passage, cut from the fabric of spacetime, its horizon rippling with psionic energy. Sensor data is erratic, and the crew of our science vessel reports strange disturbances: wildly visceral dreamlike visions, a persistent sense of being watched, fitful hallucinations...

Despite the frustrating lack of useful telemetry, it seems clear we have stumbled on a tunnel through uncharted reaches. A dangerous path, yet the rewards may be great; on the tunnel's far side lies a distant corner of the galaxy.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

Something waits in the \[From.GetName\] system: a veiled passage, cut from the fabric of spacetime, its horizon rippling with psionic energy. Sensor data is erratic, but the hive has been disturbed. A persistent feeling of being watched pervades us, the distinct sense that something looms just beyond the tunnel's mouth.

Despite the frustrating lack of useful telemetry, it seems clear we have stumbled on a passage through uncharted reaches. A dangerous path, yet the rewards may be great; on the tunnel's far side lies a distant corner of the galaxy.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **None of the following:**
    - Has origin **Teachers of the Shroud**
    - Country flag *"encountered_first_shroud_tunnel"* is set
    - Country flag *"built_first_shroud_tunnel"* is set
- **FROM:**
  - Star flag *"shroud_tunnel_nexus"* is set OR Star flag *"shroud_tunnel_node"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"encountered_first_shroud_tunnel"*
  - Add Seen Bypass Type: Shroud Tunnel

## Options (1)

1. What mysteries lie beyond the veil?

## Option 1 of 1: What mysteries lie beyond the veil?

Button text key: `enclave.100.a`

## Flags set by this event

`encountered_first_shroud_tunnel`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
