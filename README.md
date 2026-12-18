# Octo Subnet Calculator

<img src="./assets/lightsaber.gif" alt="Animated lightsaber" width="80" height="80">

Octo is a client-side subnet toolkit for IPv4 networks. It calculates address ranges and masks, splits networks into equal subnets, sizes prefixes for host requirements, plans variable-length subnet masks (VLSM), summarizes routes, and checks common connectivity scenarios.

Octo runs entirely in the browser. No account, server, database, or API is required.

The live site is available at [octo.vyzz.runs-on.dev](https://octo.vyzz.runs-on.dev).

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
- Receive the smallest CIDR prefix that provides enough usable addresses.
- See the corresponding netmask and usable address capacity.
- Includes a visual utilization meter.

### Troubleshooting Checks

Check whether two hosts share a subnet, validate a gateway, or detect overlapping networks.

- **Same subnet** — determine whether two hosts can communicate directly or need a router.
- **Gateway** — validate whether a gateway is inside a host's subnet and is usable.
- **Overlap** — detect overlap between two routed interfaces or address ranges.

The checker also identifies network and broadcast addresses, address conflicts, mismatched masks, and invalid gateway choices.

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

## IPv6 Status

IPv6 navigation is included, but `ipv6.html` is currently a placeholder. IPv6 tools are still in development and are not yet functional.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a focused feature branch.
3. Make and test your changes locally.
4. Open a pull request describing the behavior changed.

Before submitting, test address types that cover `/0`, `/31`, `/32`, private and public ranges, and invalid-prefix cases.

## Acknowledgments

Thanks to [Claude](https://claude.ai/) for helping build and refine Octo.

## Author

Created by [vyzz](https://github.com/vyshnvv).
