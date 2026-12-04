# STH_technology.2010

- **Type:** Event
- **ID:** `STH_technology.2010`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2010](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Country flag *"united_earth"* is set
  - Country flag *"united_human_remnant"* is set
  - Country flag *"terra_prime"* is set
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"terran_empire"* is set
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"garidian_republic"* is set
  - Country flag *"the_dominion"* is set
  - Country flag *"klingon_empire"* is set
  - Country flag *"cardassian_union"* is set
- Last Increased Tech: Transorbital Fighter Craft OR Last Increased Tech: Miniaturised Warp Core OR Last Increased Tech: Deep-Space Ready Fighter Craft OR Last Increased Tech: Dedicated Fighter Wing

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Transorbital Fighter Craft
- **Then do:**
  - Sth Safe Give Tech Engineering Industry 1302: **yes**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Transorbital Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: DuQwl Light Raider
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid** OR Species class is **Humanoid**
  - Last Increased Tech: Transorbital Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Jian Short-Range Defender
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Transorbital Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Short-Range Pursuit Craft
    - Message: **no**
- **If the following is true:**
  - Species class is **Morphogenic**
  - Last Increased Tech: Transorbital Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Short-Range Jem'Hadar Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Miniaturised Warp Core
- **Then do:**
  - **Give Technology:**
    - Tech: Class F Shuttlecraft
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Miniaturised Warp Core
- **Then do:**
  - **Give Technology:**
    - Tech: S'Kul Heavy Raider
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid** OR Species class is **Humanoid**
  - Last Increased Tech: Miniaturised Warp Core
- **Then do:**
  - **Give Technology:**
    - Tech: Gladius Space Superiority Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Miniaturised Warp Core
- **Then do:**
  - **Give Technology:**
    - Tech: Vystan Stealth Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Morphogenic**
  - Last Increased Tech: Miniaturised Warp Core
- **Then do:**
  - **Give Technology:**
    - Tech: Jem'Hadar Assault Craft
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Deep-Space Ready Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Peregrine Assault Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Deep-Space Ready Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: B'rel Design Family Miniaturisation
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid** OR Species class is **Humanoid**
  - Last Increased Tech: Deep-Space Ready Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Kahleh Light Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Deep-Space Ready Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Hideki Assault Vessel
    - Message: **no**
- **If the following is true:**
  - Species class is **Morphogenic**
  - Last Increased Tech: Deep-Space Ready Fighter Craft
- **Then do:**
  - **Give Technology:**
    - Tech: Jem'Hadar Heavy Patrol Boat
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Dedicated Fighter Wing
- **Then do:**
  - **Give Technology:**
    - Tech: Delta Flyer Prototype
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Dedicated Fighter Wing
- **Then do:**
  - **Give Technology:**
    - Tech: NuQ'Duj Assault Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid** OR Species class is **Humanoid**
  - Last Increased Tech: Dedicated Fighter Wing
- **Then do:**
  - **Give Technology:**
    - Tech: Scorpion Attack Fighter
    - Message: **no**
- **If the following is true:**
  - Species class is **Humanoid**
  - Last Increased Tech: Dedicated Fighter Wing
- **Then do:**
  - **Give Technology:**
    - Tech: Advanced Pursuit Craft
    - Message: **no**
- **If the following is true:**
  - Species class is **Morphogenic**
  - Last Increased Tech: Dedicated Fighter Wing
- **Then do:**
  - **Give Technology:**
    - Tech: Alpha Jem'Hadar Fighter
    - Message: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
