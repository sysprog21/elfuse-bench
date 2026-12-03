window.BENCHMARK_DATA = {
  "lastUpdate": 1796260406621,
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
      },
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
          "id": "c45d99b01e09b69278371e15bcfad0fa276d698c",
          "message": "Merge pull request #556 from moltocantabile/fix/llvm-shim-extraction\n\nExtract the Mach-O shim with LLVM objcopy",
          "timestamp": "2026-12-03T08:24:20+08:00",
          "tree_id": "ebbe0d0e4091c4faecb7421c981fe7439bccf4b1",
          "url": "https://github.com/sysprog21/elfuse/commit/c45d99b01e09b69278371e15bcfad0fa276d698c"
        },
        "date": 1796260406272,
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
            "value": 0.9725,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.97205,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.0752,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0682,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.12525,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.1206,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 11.99885,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 12.005,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 5699.3113,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 5421.46725,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 21389.5524,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 21870.6662,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 49.9365,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 49.719,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 37.0815,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 37.152,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 38.5165,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 38.719,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 886.626,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 925.061,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.097,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 43.7035,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4146.0505,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4159.0915,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 18.9555,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 18.723,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 73.619,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 73.594,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 9437.41,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4326.104,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 623.745,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1102.501,
            "unit": "ms",
            "extra": "median of 10 samples"
          }
        ]
      }
    ]
  }
}