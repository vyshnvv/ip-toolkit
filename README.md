# Octo Subnet Calculator

Octo is a fast, responsive, client-side subnet toolkit for IPv4 networks. It calculates address ranges and masks, splits networks into equal subnets, sizes prefixes for host requirements, plans variable-length subnet masks (VLSM), summarizes routes, and checks common connectivity scenarios.

The application runs entirely in the browser. No account, server, database, or API is required.

## Features

### IPv4 Calculator

- Parse an IPv4 address with either a prefix or a dotted netmask.
- Display:
  - Address classification
  - Network address
  - Netmask
  - Wildcard mask
  - Broadcast address
  - Usable host range
  - Usable host count
- Visualize all 32 address bits, separated into network and host portions.
- Adjust the prefix with a range slider.
- Copy any calculated value by clicking it.

### Equal Subnet Splitter

- Split an existing network into 2 or more subnets.
- Choose a subnet count with quick-access buttons or enter a custom value.
- Optionally specify a required host count per subnet.
- Compare valid prefix choices when more than one mask fits.
- View block size, usable hosts, network address, host range, and broadcast address.
- Copy individual subnet CIDRs and highlight matching rows and segments.

### Host Sizing

- Enter a required host count.
- Receive the smallest CIDR prefix that can provide enough usable addresses.
- See the corresponding netmask and usable address capacity.
- Includes a visual utilization meter.

### Troubleshooting Check

The Check page provides three modes:

1. **Same subnet** - determine whether two hosts can communicate directly or need a router.
2. **Gateway** - validate whether a gateway is inside a PC's subnet and is usable.
3. **Overlap** - detect overlap between two routed interfaces or address ranges.

The checker also identifies network/broadcast addresses, address conflicts, mismatched masks, and invalid gateway choices.

### Route Summarization

- Enter one or more IPv4 networks, separated by lines, commas, or semicolons.
- Calculate the smallest route that covers every listed network.
- Show the summarized CIDR, netmask, covered range, and number of extra addresses.

### VLSM Planner

- Start with a parent network and add subnets with different host requirements.
- Assign an optional descriptive name to each subnet size.
- Specify how many subnets of each size are required.
- Allocate the largest subnet blocks first.
- View the resulting network, prefix, usable host range, and broadcast address.
- Save VLSM rows and other form values in browser local storage.

### User Experience

- Responsive desktop and mobile layout
- Light and dark themes
- Theme preference and calculator form persistence
- Copy-to-clipboard controls with status feedback
- Reduced-motion support
- Keyboard-friendly navigation and skip links
- Optional GSAP/ScrollTrigger animations

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Calculator | `index.html` | IPv4 details and equal subnet splitting |
| Hosts | `hosts.html` | Smallest prefix for a host count |
| Check | `check.html` | Same-subnet, gateway, and overlap checks |
| Summary | `summary.html` | IPv4 route summarization |
| IPv6 | `ipv6.html` | Reserved placeholder; IPv6 tools are in development |
| VLSM | `vlsm.html` | Variable-length subnet planning |

## Quick Start

Octo is a static site and can be used in one of two ways.

### Open the files directly

Open `index.html` in a modern browser.

### Serve locally

From the project directory:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/
```

No build step or dependency installation is required.

## Usage Examples

### IPv4 address

Use a prefix:

```text
192.168.10.50/24
```

Or use a dotted netmask:

```text
192.168.10.50/255.255.255.0
```

For a host sizing example, enter `50` on the Hosts page. Octo returns `/26`, because `/26` provides 62 usable host addresses.

For route summarization, enter networks such as:

```text
172.16.4.0/24
172.16.5.0/24
172.16.6.0/24
172.16.7.0/24
```

## Project Structure

```text
.
├── index.html              # IPv4 calculator and subnet splitter
├── hosts.html              # Host-based prefix sizing
├── check.html              # Subnet, gateway, and overlap checks
├── summary.html            # Route summarization
├── ipv6.html               # IPv6 placeholder
├── vlsm.html               # VLSM planner
├── css/
│   └── styles.css          # Shared responsive styles and themes
├── js/
│   ├── common.js           # Parsing, formatting, persistence, and copy helpers
│   ├── calculator.js       # IPv4 calculations and equal splitting
│   ├── hosts.js            # Host-count prefix sizing
│   ├── check.js            # Troubleshooting checks
│   ├── summary.js          # Route summarization
│   ├── vlsm.js             # VLSM allocation
│   └── motion.js           # Shared animation setup
├── shared/
│   └── nav-footer.js       # Shared navigation and footer
└── img/
    └── octo.svg            # Octo favicon
```

## Implementation Notes

- IPv4 addresses are represented as unsigned 32-bit integers.
- Prefixes range from `/0` through `/32`.
- Usable host calculations follow conventional IPv4 rules:
  - `/31` and `/32` are handled separately from normal subnet host ranges.
  - `/31` is presented as a point-to-point block.
  - `/32` is presented as a single host.
- Dotted masks must be contiguous; mixed or non-contiguous masks are rejected.
- Form values are persisted in `localStorage` under `subnet:state`.
- Clipboard actions use the modern Clipboard API and fall back to displayed text when clipboard access is unavailable.
- External fonts and GSAP libraries are loaded from CDNs. Core subnet calculations use only the local JavaScript files, but optional motion and custom fonts require network access.

## Browser Support

Use a current version of Chrome, Edge, Firefox, or Safari.

The interface is responsive and adapts to narrow screens. Animations automatically respect the browser's reduced-motion preference.

## Privacy

Octo performs calculations locally in the browser. Address and calculator inputs are stored only in local storage on the current browser for persistence between visits. They are not sent to an application server.

## IPv6 Status

IPv6 navigation is included, but the current `ipv6.html` page is a placeholder and is not yet a functional IPv6 calculator.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a focused feature branch.
3. Make and test your changes locally.
4. Open a pull request describing the behavior changed.

Before submitting, test with address types that cover `/0`, `/31`, `/32`, private and public ranges, and invalid-prefix cases.

## Author

Created by [vyzz](https://github.com/vyshnvv).
