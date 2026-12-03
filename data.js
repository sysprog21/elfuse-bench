window.BENCHMARK_DATA = {
  "lastUpdate": 1796258313008,
  "repoUrl": "https://github.com/sysprog21/elfuse",
  "entries": {
    "Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "jserv@ccns.ncku.edu.tw",
            "name": "Jim Huang",
            "username": "jserv"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f7ae1830ff5cc35eb906e1a6d5ee3aafba27e9d",
          "message": "Merge pull request #555 from moltocantabile/fix/rosetta-bss\n\nFix unaligned x86-64 BSS loading under Rosetta",
          "timestamp": "2026-12-03T08:23:47+08:00",
          "tree_id": "bb31cfa2f5339bbbdc2f65e83af3b19c0aba2fcc",
          "url": "https://github.com/sysprog21/elfuse/commit/3f7ae1830ff5cc35eb906e1a6d5ee3aafba27e9d"
        },
        "date": 1796258312793,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0231,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0231,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.96685,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.968,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.06525,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.06045,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.1132,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.11565,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 12.02005,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 11.9939,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 5589.77035,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 5414.96375,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 20692.8913,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 21211.0529,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 50.0965,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 50.008,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 36.798,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 36.5515,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 36.795,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 36.2495,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 900.056,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 889.799,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.872,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 45.7395,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4114.715,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4108.0405,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.2605,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.0905,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 73.485,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 72.2505,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 10835.133,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4329.59,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 609.076,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1304.065,
            "unit": "ms",
            "extra": "median of 10 samples"
          }
        ]
      }
    ]
  }
}