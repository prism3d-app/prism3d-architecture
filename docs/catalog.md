# How a filament color reaches a workshop

The [filament catalog](https://github.com/prism3d-app/prism3d-filament-catalog)
answers **what a material is**. The Filament module answers **which spools
this workshop owns**. They meet in a local query, not a network call.

## 1. Collect and review

[Sources and review](diagrams/collection.md) · [Catalog source rules](https://github.com/prism3d-app/prism3d-filament-catalog#sources)

The Open Filament Database supplies the base. OpenPrintTag fills gaps and
adds colors. A maker's technical data sheet takes precedence for the values
it states. When there is no sheet, a supported maker store page can supply
specifications. Store links are useful; volatile prices and store stock
are not catalog facts.

The [collection workflow](https://github.com/prism3d-app/prism3d-filament-catalog/blob/main/.github/workflows/collect.yml)
proposes changes for review. Values carry source information. Held-back
values and their reasons appear in [errata](https://github.com/prism3d-app/prism3d-filament-catalog/blob/main/ERRATA.md),
not as verified specifications. The producer owns matching, aliases and
retired IDs. Its `catalog.db` is a DoltLite reference dataset versioned in
Git, **not** a file that a workshop opens.

## 2. Publish once, adopt separately

[Publication and image build](diagrams/publication.md) · [Application contract](https://github.com/prism3d-app/prism3d/blob/main/docs/adr/0018-published-filament-catalog.md)

| Step | Input and result | What stops the change |
| --- | --- | --- |
| [Catalog release](https://github.com/prism3d-app/prism3d-filament-catalog/blob/main/.github/workflows/release.yml) | A changed, reviewed dataset permits a `catalog-<version>` tag. | No change means no new data release. A format change needs coordinated consumer work. |
| [Publish](https://github.com/prism3d-app/prism3d-filament-catalog/blob/main/.github/workflows/publish.yml) | One snapshot yields `catalog.sqlite.gz`, `manifest.json`, JSON-LD index and brand files, and `context.jsonld` in a GHCR OCI artifact. | The exporter checks the [published schema](https://github.com/prism3d-app/prism3d-filament-catalog/blob/main/src/catalog/export/catalog.sqlite.sql). |
| [Adopt](https://github.com/prism3d-app/prism3d/blob/main/docker/filament-catalog.Dockerfile) | A reviewed pin change selects the artifact by tag and digest for the application image build. The pin file is not itself built. | [Fetch checks](https://github.com/prism3d-app/prism3d/blob/main/docker/fetch-catalog.sh) reject wrong artifact types, version mismatches and inconsistent hashes. Do not follow `latest`. |
| [Bundle](https://github.com/prism3d-app/prism3d/blob/main/Dockerfile) | Workshop and standalone Filament carry the compressed SQLite snapshot, manifest, license and source credits. Other readers can use the JSON-LD exports. | The [catalog check](https://github.com/prism3d-app/prism3d/blob/main/apps/filament/service/src/catalog.rs) rejects missing or incompatible data at image build time. |

The producer's release and the application's release are two different
events. Updating the catalog repository does **not** change any installed
workshop. The catalog's OCI delivery is not a decision about how browser
engine packages will be delivered.

## 3. Load locally and preserve inventory

[Reference data versus inventory](diagrams/catalog.md)

At startup, the [reader](https://github.com/prism3d-app/prism3d/blob/main/crates/filament/src/catalog/store.rs)
checks the compressed file against the manifest, bounds decompression,
checks the exact schema and opens SQLite in memory for queries only. A
present but corrupt or incompatible snapshot stops startup. Development
without a snapshot can use an empty catalog. Neither path fetches a
replacement from the registry.

The [inventory refresh](https://github.com/prism3d-app/prism3d/blob/main/apps/filament/service/src/details.rs)
updates missing or outdated copies on linked spools without overwriting
personal edits. If a rollback loses a color, preserve the link and the
previous copy. A custom spool stays local. Editing stock never writes to
the public catalog.

Three similarly named assets serve different purposes:

- `catalog.sqlite.gz` is the distributed **filament reference**.
- `catalog.sqlite3` is the default persistent **Storage registry** in the
  Projects process. It tracks managed storage, not materials.
- `filaments.json` is a separate [printer detail extract](https://github.com/prism3d-app/prism3d/blob/main/docs/development/README.md#filament-catalog-and-library)
  from the Open Filament Database. It is not the merged Filament catalog.

## One color, two workshops

[Color lookup sequence](diagrams/lookup.md)

An integration with `catalog:read` calls
`GET /api/filament/v1/catalog/colors/{color_id}`. The
[handler](https://github.com/prism3d-app/prism3d/blob/main/apps/filament/service/src/public_api/catalog.rs)
resolves the color in memory and counts matching spools in its own inventory.
Two workshops running the same image can return the same color and different
counts. A client must not reuse one workshop's response in another. The
[browser routes](https://github.com/prism3d-app/prism3d/blob/main/apps/filament/service/src/catalog.rs)
use the same catalog but a different contract. A display swatch or translated
name is not a replacement for a canonical color ID.

Reviewed against [the public catalog producer](https://github.com/prism3d-app/prism3d-filament-catalog/tree/8420ce6a29ac672c19b79ac30fb6766b2d46c810)
and [the consumer's pin](https://github.com/prism3d-app/prism3d/blob/5260a564c7536f1b49732bd1659de0bc4b3fe6cd/docker/filament-catalog.Dockerfile).
These snapshots document the contract; the producer's current branch is
not necessarily the catalog version in a particular image.
