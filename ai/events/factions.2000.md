# Governing Ethics Shift in the \[TargetFaction.Owner.GetName\]

- **Type:** Event
- **ID:** `factions.2000`
- **Listed in:** [Events > factions](https://www.stnewhorizons.org/ai/events/groups/factions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.2000](https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `factions` (faction: generic, category: misc, 7 events)
- **Title:** Governing Ethics Shift in the \[TargetFaction.Owner.GetName\] (text key `factions.2000.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `event_target:TargetFaction.Owner.capital_scope`
- **Picture:** `GFX_evt_alien_propaganda` ([image](https://www.stnewhorizons.org/pictures/alien_propaganda.webp))
- **Source file:** `faction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "TargetFaction":**
  - **Depending on:**
    - Trigger: Is Pop Faction Type
    - **Imperialist:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED IMPERIALIST
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Supremacist:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED SUPREMACIST
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Isolationist:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED ISOLATIONIST
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Totalitarian:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED TOTALITARIAN
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Progressive:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED PROGRESSIVE
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Prosperity:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED PROSPERITY
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Technologist:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED TECHNOLOGIST
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].
    - **Xenoist:**
      - **The root scope:**
        - **Create Faction Shifted Message:**
          - FACTION TYPE: MESSAGE FACTION EMBRACED XENOIST
          - FACTION INTRO: \[TargetFaction.Owner.GetName\] has embraced a \[TargetFaction.GetFactionType\], becoming more \[TargetFaction.GetEthicEquivelent\].

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
