# Sketchfab — 3D Asset Discovery and Licensing

**Status:** PARTIALLY VERIFIED  
**Role:** Discovering, previewing and downloading third-party 3D models  
**Official site:** https://sketchfab.com/

## Why use it
Sketchfab provides a large searchable model catalogue and a 3D viewer. Its Download API supports downloadable assets in glTF, GLB and USDZ formats, subject to authentication and the platform's API rules.

## Licensing is per asset
Do not assume all downloadable models are free for commercial use. Check the exact model page and license:
- CC0: no attribution required, though credit is welcome.
- CC BY: attribution required.
- CC BY-SA: attribution and ShareAlike obligations.
- CC BY-NC: non-commercial restriction; unsuitable for commercial projects.
- Other licenses may have different restrictions.

Preserve the creator name, source URL, license name/version and required attribution with the project.

## Download/API caveat
Sketchfab's Download API requires user authentication and an authorized download request. Temporary download URLs expire; do not hardcode or cache them as permanent links. The API is not a shortcut around the model's license or the platform's terms.

## Vehicle model warning
A user-uploaded vehicle model may contain manufacturer marks, racing-series branding, sponsor logos, driver likenesses or copyrighted livery. A Creative Commons license on the mesh does not necessarily clear all third-party rights embedded in the model. For a public portfolio, consider a generic/unbranded vehicle or remove protected marks unless permission is established.

## Asset intake checklist
- [ ] Model is marked downloadable.
- [ ] Exact license and version recorded.
- [ ] Commercial use allowed if relevant.
- [ ] Attribution text and creator link recorded.
- [ ] ShareAlike/NC/ND conditions reviewed.
- [ ] Third-party logos/likenesses/branding reviewed separately.
- [ ] File inspected for malware-risk and unexpected content before opening.
- [ ] Geometry/material/texture quality inspected in Blender.

## Sources
- https://sketchfab.com/developers/download-api
- https://sketchfab.com/developers/download-api/guidelines
- https://sketchfab.com/developers/download-api/downloading-models
- https://sketchfab.com/developers/terms

**Validation:** Official Sketchfab API and licensing guidance reviewed. No individual model was downloaded or license-audited.
