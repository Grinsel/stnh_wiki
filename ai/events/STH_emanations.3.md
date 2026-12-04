# An alien burial ground discovered

- **Type:** Event
- **ID:** `STH_emanations.3`
- **Listed in:** [Events > STH_emanations](https://www.stnewhorizons.org/ai/events/groups/sth-emanations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_emanations&selectedEvent=STH_emanations.3](https://www.stnewhorizons.org/events.html?namespace=STH_emanations&selectedEvent=STH_emanations.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_emanations` (faction: generic, category: anomaly, 4 events)
- **Title:** An alien burial ground discovered (text key `STH_emanations.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alienbodies` ([image](https://www.stnewhorizons.org/pictures/alienbodies.webp))
- **Source file:** `STH_anomaly_emanations.txt`

## Description

Upon reaching the asteroid field our scientists discover that the odd readings we were previously picking up seem to originate from caverns inside the asteroids, some of which even seem to have an atmosphere of their own. After sending a landing party to explore one of these sites our team stumbles upon a large quantity of alien bodies rapped around in some kind of biopolymer residues laying at the bottom of a cavern.

By running further tests it is discovered that the readings of the unknown element appear to be coming from these alien bodies as they slowly decompose. The asteroid field as a whole also seems to have a unique and fluctuating energy pattern that appears to be still drawing some faint energy from some of the more recently deposited alien bodies. While conducting these studies our scientists observe an opening of a subspace vacuole that disappears as suddenly as it first appeared, but leaves behind a fresh alien body.

Now the question becomes what should we do? Exploring the previously unknown element discovered here and the field's strange energy patterns could expand our scientific knowledge of the universe significantly. However what is clear as well is that this is a burial site for some unknown alien species who laid their dead here to rest.

## Options (3)

1. Set up a research station.
2. We should respect the dead and leave them alone.
3. What fortune. Our population will grow.

## Option 1 of 3: Set up a research station.

Button text key: `STH_emanations.3.a`

**Tooltip:** *Add deposit 8 physics research.* (key `STH_emanations.3.a.tooltip`)

### Effects

- **Target "emanations":**
  - Set Deposit: Anomalous Readings

## Option 2 of 3: We should respect the dead and leave them alone.

Button text key: `STH_emanations.3.b`

### Effects

- **The owner:**
  - Medium Scaling Unity Reward: **yes**

## Option 3 of 3: What fortune. Our population will grow.

Button text key: `STH_emanations.3.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"kobali_republic"* is set

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"kobali_republic"* is set

### Effects

- **The owner:**
  - Apply modifier **"Small population growth speed boost"** for 1000 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
