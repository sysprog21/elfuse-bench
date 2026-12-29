window.BENCHMARK_DATA = {
  "lastUpdate": 1798586214138,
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
          "id": "0caec7d33767f78838821ec9444784882786dba4",
          "message": "Merge pull request #570 from sysprog21/sigchld-kill-kept-wait\n\nWait for the kept SIGCHLD of a cross-process kill",
          "timestamp": "2026-12-03T11:18:21+08:00",
          "tree_id": "1a4c5e974d001331338919323ab70cd7d2308dd2",
          "url": "https://github.com/sysprog21/elfuse/commit/0caec7d33767f78838821ec9444784882786dba4"
        },
        "date": 1796270008645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0229,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0229,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.956,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.95795,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.05625,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0696,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.1626,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.15665,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 12.4128,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 12.341,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 5740.56935,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 5972.16815,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 21063.44565,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 21446.36075,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 50.397,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 50.5795,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 37.3725,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 37.2685,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 38.2075,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 37.845,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 903.17,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 889.2045,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 43.664,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 45.4415,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4130.6065,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4109.1595,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 18.4425,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 18.773,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 72.801,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 71.433,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 11055.724,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4211.433,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 703.712,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1091.168,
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
          "id": "75e4a216135ec1d0a55dc46e70f4e43809a43c82",
          "message": "Merge pull request #549 from jotpalch/pr-dev-bus-links\n\nFollow /dev/bus links in the guest namespace",
          "timestamp": "2026-12-04T11:31:28+08:00",
          "tree_id": "ff545b8c37e66cf6d481731d4309115da66b8e2b",
          "url": "https://github.com/sysprog21/elfuse/commit/75e4a216135ec1d0a55dc46e70f4e43809a43c82"
        },
        "date": 1796356116965,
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
            "value": 0.97265,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.9809,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.0691,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.07715,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.11925,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.1203,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 11.97885,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 12.01775,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 5481.25505,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 5550.28445,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 21473.36955,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 21096.73425,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 49.5065,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 49.8235,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 37.2295,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 36.8535,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 39.3145,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 38.687,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 905.438,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 899.5,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.5365,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 45.02,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4117.389,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4116.714,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 18.592,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 19.021,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 72.266,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 71.693,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 10998.066,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4383.826,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 712.701,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1399.263,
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
          "id": "ec9a36e35790ee97d3f67858ce83ec10b1d320aa",
          "message": "Merge pull request #589 from xalestar/prot-none-stale-bytes\n\nDiscard PROT_NONE memory with its mapping",
          "timestamp": "2026-12-14T20:45:32+08:00",
          "tree_id": "42d7652bea9b3bb5078e08a8fc820f4f7a899163",
          "url": "https://github.com/sysprog21/elfuse/commit/ec9a36e35790ee97d3f67858ce83ec10b1d320aa"
        },
        "date": 1797253199492,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0232,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0232,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.9595,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.96755,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.06385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0641,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.1328,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.1487,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 12.11855,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 12.0717,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 5844.52585,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 5897.2205,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 21051.1111,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 21619.97775,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 49.317,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 49.2275,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 37.0135,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 36.8635,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 37.2005,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 37.622,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 920.6925,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 916.561,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.3545,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 43.772,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4131.4815,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4118.4565,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 19.058,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 18.838,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 71.0455,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 71.606,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 10934.961,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4487.363,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 483.529,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1099.283,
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
          "id": "66ba31f3dc8f490ec8c1bb9e874ca3850038f3d5",
          "message": "Merge pull request #604 from xalestar/so-domain-protocol\n\nAnswer SO_DOMAIN and SO_PROTOCOL from the host",
          "timestamp": "2026-12-17T15:31:17+08:00",
          "tree_id": "604f3dcbbec16cb2f4ef0f3e94b48bbe2edbef9a",
          "url": "https://github.com/sysprog21/elfuse/commit/66ba31f3dc8f490ec8c1bb9e874ca3850038f3d5"
        },
        "date": 1797495846398,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.02385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.0041,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 1.00315,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.11065,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.1077,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.33945,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.35385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.3795,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.3907,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6524.33415,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6701.46725,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 21533.97925,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 21704.5563,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 50.0115,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 50.2865,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.312,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.147,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 38.645,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 38.3275,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 946.08,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 914.028,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.4745,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 44.131,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4216.383,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4224.2405,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 19.9875,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.416,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 73.8515,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 73.1815,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 11023.502,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4306.908,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 552.597,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1287.59,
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
          "id": "d9cef3a0a5723ca41746f2c2c14fcbe5e3d9a1bd",
          "message": "Merge pull request #601 from xalestar/high-image-placement\n\nStart an ET_EXEC linked inside the mmap RX area",
          "timestamp": "2026-12-18T00:13:35+08:00",
          "tree_id": "3c92941ef08d3da69859ea90187297879ee505f6",
          "url": "https://github.com/sysprog21/elfuse/commit/d9cef3a0a5723ca41746f2c2c14fcbe5e3d9a1bd"
        },
        "date": 1797524903364,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.02395,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0241,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.01525,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 1.014,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.1176,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.12105,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.3691,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.3737,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.6073,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.56335,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6884.2703,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6505.801,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 22028.4281,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 22019.09595,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 50.147,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 50.1025,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.5485,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.6175,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 38.358,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 38.444,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 965.1085,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 936.3635,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.837,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 44.5745,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4264.87,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4229.721,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.521,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.474,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 73.4155,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 73.891,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 11147.376,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4029.666,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 406.758,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1118.232,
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
          "id": "e8273328335cfaa1d5cd52c1a0fcc61ab13bd77d",
          "message": "Merge pull request #551 from xalestar/wait4-options\n\nReject wait4 options that Linux refuses",
          "timestamp": "2026-12-19T13:00:36+08:00",
          "tree_id": "d59a8b6106149498f94b10e78a20f793f8bbd36d",
          "url": "https://github.com/sysprog21/elfuse/commit/e8273328335cfaa1d5cd52c1a0fcc61ab13bd77d"
        },
        "date": 1797658530227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.02375,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.0043,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 1.01055,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.1098,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.11405,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.522,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.47425,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 14.60495,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 14.6053,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6706.8732,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6195.90245,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 21902.70055,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 22137.26085,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.986,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.972,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 39.3945,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 39.41,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 39.2735,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 38.639,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 926.0495,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 903.8605,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 45.131,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 44.7345,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4354.028,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4358.6575,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 19.519,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 19.814,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 75.4975,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 75.2445,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 10890.519,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 4291.179,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 399.274,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 1112.211,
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
          "id": "d24a485f97f71cff091a1b0ae31d67c75bb861e6",
          "message": "Merge pull request #586 from xalestar/exec-reset-cow\n\nPunch a fork child's slab instead of zeroing it",
          "timestamp": "2026-12-19T13:57:34+08:00",
          "tree_id": "e7d1ea6b810e98ed758ae8cfc650c40eb733e618",
          "url": "https://github.com/sysprog21/elfuse/commit/d24a485f97f71cff091a1b0ae31d67c75bb861e6"
        },
        "date": 1797661350966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0239,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.02375,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.0135,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 1.00905,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.11055,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.1155,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.5063,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.51015,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 14.61265,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 14.6114,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6258.49505,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6452.21865,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 6822.5638,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 22062.5651,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 53.1855,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.481,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 39.4315,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 39.5955,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 35.9105,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 37.9085,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 667.843,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 983.3935,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 41.9045,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 45.1745,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4352.492,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4351.997,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 19.68,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 19.633,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.2685,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 72.841,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5762.27,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2604.97,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 502.29,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 643.903,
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
          "id": "83c338e2dcb328a0d4b63d5fd7c50fde02b6f509",
          "message": "Merge pull request #605 from xalestar/splice-input-dry\n\nReturn from splice once the input runs dry",
          "timestamp": "2026-12-19T14:07:03+08:00",
          "tree_id": "6b1829954d05af43bd754ec41e1fb8a645795549",
          "url": "https://github.com/sysprog21/elfuse/commit/83c338e2dcb328a0d4b63d5fd7c50fde02b6f509"
        },
        "date": 1797663390189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0242,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.02405,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.01865,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 1.01915,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.1183,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.1236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.38255,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.3774,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.6548,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.6353,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6630.70985,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6381.963,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7339.8708,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7081.22615,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 51.6545,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 51.487,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.7615,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.4645,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 35.277,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 35.7505,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 644.234,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 662.819,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.114,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.315,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4253.675,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4258.233,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.751,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.279,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.352,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.2295,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5651.894,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2654.955,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 505.702,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 650.114,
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
          "id": "45f77c0b5323a9da2bcd4e4ae64bd0bae261da6d",
          "message": "Merge pull request #572 from xalestar/drain-after-exit\n\nStop registry and shim-page writes after exit",
          "timestamp": "2026-12-19T18:47:59+08:00",
          "tree_id": "0146ab1e55d8d6566f3a490793295b174ab66767",
          "url": "https://github.com/sysprog21/elfuse/commit/45f77c0b5323a9da2bcd4e4ae64bd0bae261da6d"
        },
        "date": 1797678082517,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0239,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0239,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.0002,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.99865,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.1035,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.10175,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.3563,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.37285,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.5819,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.56355,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6753.4594,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6432.773,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7142.6,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7111.6528,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 50.9405,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 51.245,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.5455,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.5315,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 35.292,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 35.4695,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 650.363,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 686.8055,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 41.969,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.131,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4224.282,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4223.762,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.128,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.191,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.6745,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.626,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5764.912,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2605.613,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 501.156,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 647.124,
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
          "id": "560f954fac94912669171008d0d6b018b81b4760",
          "message": "Merge pull request #606 from xalestar/mprotect-merge\n\nMerge file mappings again after mprotect",
          "timestamp": "2026-12-19T18:49:27+08:00",
          "tree_id": "7ec9bf1788d09d737977354e0dac315699ba2cb1",
          "url": "https://github.com/sysprog21/elfuse/commit/560f954fac94912669171008d0d6b018b81b4760"
        },
        "date": 1797679945113,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.02365,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.99355,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.99765,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.1078,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.1106,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.47905,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.46525,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 14.45755,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 14.4828,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6330.42665,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6496.78785,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 6671.84555,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 6798.756,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.3145,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.2715,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 39.127,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 39.3215,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 36.5035,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 35.719,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 610.6005,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 653.8975,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.7055,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.116,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4305.477,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4306.4275,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 19.9565,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 19.596,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 69.752,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 69.069,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5748.53,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2654.962,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 398.422,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 645.814,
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
          "id": "f97be3649afa497611d20f0fcdf629aff99b1947",
          "message": "Merge pull request #602 from xalestar/sysroot-maps-exe\n\nName the image by its guest path in maps",
          "timestamp": "2026-12-20T17:58:09+08:00",
          "tree_id": "8f4065ce3287be11e7b0b2e6893aa7e0648f6ffc",
          "url": "https://github.com/sysprog21/elfuse/commit/f97be3649afa497611d20f0fcdf629aff99b1947"
        },
        "date": 1797762864681,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.024,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0239,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 1.0132,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 1.0133,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.1175,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.1201,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.35925,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.37225,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.6177,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.6497,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6787.6678,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6456.65065,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7078.9117,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7287.7557,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 50.6905,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 50.7845,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.6815,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.5395,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 60.425,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 61.1095,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 652.584,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 634.455,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.62,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.5585,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4420.354,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4425.9225,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 21.208,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 21.2965,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.9905,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 71.4795,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5745.087,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2624.633,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 528.312,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 655.981,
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
          "id": "c55ae227f9f0c6c9e3607c945cf387b85a3c3f86",
          "message": "Merge pull request #628 from xalestar/fixed-above-limit\n\nKeep fixed mappings above mmap_limit off mmap_next",
          "timestamp": "2026-12-24T01:03:44+08:00",
          "tree_id": "0b41b84c4ca0f30e218cc3418a62cd712a76b1b0",
          "url": "https://github.com/sysprog21/elfuse/commit/c55ae227f9f0c6c9e3607c945cf387b85a3c3f86"
        },
        "date": 1798046842779,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.984,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.98765,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.087,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0913,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.45385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.45295,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 14.3844,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 14.34915,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 5985.56645,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6543.99315,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 6879.3069,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 6607.4578,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.5905,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.684,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.951,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 39.032,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 35.5855,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 36.0005,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 645.8715,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 644.032,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.514,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 43.2345,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4472.1665,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4463.818,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.5105,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.4475,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.361,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.3385,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5646.332,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2615.809,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 497.274,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 651.284,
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
          "id": "b72d0279e8c365409d0a669d6d9a8dd85402eda7",
          "message": "Merge pull request #608 from xalestar/futex-cross-process\n\nWake a shared futex waiter in another process",
          "timestamp": "2026-12-24T17:31:41+08:00",
          "tree_id": "c13d4ee9def650f289ec3eb3bcab44ce26a0656e",
          "url": "https://github.com/sysprog21/elfuse/commit/b72d0279e8c365409d0a669d6d9a8dd85402eda7"
        },
        "date": 1798108187483,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.02385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.9935,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.9971,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.0992,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0966,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.3515,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.3418,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.5377,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.58245,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 7016.94795,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6437.22025,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7299.79415,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7069.5932,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 51.596,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 51.829,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.631,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.5955,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 37.0415,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 36.4405,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 647.15,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 634.7675,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 41.784,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 41.831,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4282.658,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4293.9975,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.1765,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.868,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 71.5765,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.645,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5599.478,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2587.377,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 501.308,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 649.915,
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
          "id": "b57a576a3ece514df1a7464e5c708ed6227f70b8",
          "message": "Merge pull request #607 from xalestar/guest-owns-host-files\n\nReport the guest as owner of the host user's files",
          "timestamp": "2026-12-26T08:16:23+08:00",
          "tree_id": "275c743892bb32124039deae9018f21d81beba9f",
          "url": "https://github.com/sysprog21/elfuse/commit/b57a576a3ece514df1a7464e5c708ed6227f70b8"
        },
        "date": 1798245069847,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.98965,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.99215,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.09865,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.09645,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.36045,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.36975,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.28165,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.5504,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6270.794,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6732.20965,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7980.9008,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7096.19405,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.2425,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 50.839,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.178,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.2805,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 34.7255,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 40.1245,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 657.8325,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 653.6945,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.6495,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 44.1975,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4204.953,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4221.289,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 21.6985,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 21.3065,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.1275,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 69.7155,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5697.461,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2567.802,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 558.48,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 658.119,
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
          "id": "18749b2c3350355e47ca7ef7d3d68021d1f3dd21",
          "message": "Merge pull request #650 from xalestar/lazy-race\n\nKeep stored bytes in MAP_NORESERVE fills",
          "timestamp": "2026-12-27T15:21:35+08:00",
          "tree_id": "86a6fc1f9c444515539ea1f5690630c52d1f0393",
          "url": "https://github.com/sysprog21/elfuse/commit/18749b2c3350355e47ca7ef7d3d68021d1f3dd21"
        },
        "date": 1798357224155,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.02385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.99015,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.9858,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.0922,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0952,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.3578,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.3603,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.24105,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.2864,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6711.01405,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6610.8213,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7776.88575,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7629.5651,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.7395,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.74,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.6635,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.5155,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 36.376,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 36.5565,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 634.3125,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 632.1055,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.906,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.981,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4271.8345,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4277.612,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.0005,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.7965,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.4725,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.1285,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5763.128,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2965.945,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 504.733,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 652.003,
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
          "id": "aeb0f199b4424b2d39a227e2aea9bd49225e7fff",
          "message": "Merge pull request #672 from xalestar/lseek-whence\n\nTranslate SEEK_DATA and SEEK_HOLE for the host",
          "timestamp": "2026-12-27T22:40:07+08:00",
          "tree_id": "307b883db8ce4e646dc4a99051593c4cce453257",
          "url": "https://github.com/sysprog21/elfuse/commit/aeb0f199b4424b2d39a227e2aea9bd49225e7fff"
        },
        "date": 1798383463937,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.02385,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.9921,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.9908,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.0998,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.09315,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.3508,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.3511,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.26675,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.24935,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6722.4337,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 7029.6257,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7580.45525,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7600.43495,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.7985,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.636,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.165,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.4005,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 35.826,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 35.834,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 666.875,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 666.9705,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.9965,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.8015,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4225.354,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4246.92,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.277,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.474,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 71.534,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 71.398,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5693.051,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2584.475,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 504.625,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 642.444,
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
          "id": "22be4209b14b75e323a241d82b29909a2ba9ca4e",
          "message": "Merge pull request #649 from xalestar/render-node\n\nAdd a render node over a virglrenderer socket",
          "timestamp": "2026-12-28T08:48:56+08:00",
          "tree_id": "bf7a421bb39a031fe0c79140d594be7aabf2d61a",
          "url": "https://github.com/sysprog21/elfuse/commit/22be4209b14b75e323a241d82b29909a2ba9ca4e"
        },
        "date": 1798419728102,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.9831,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.9814,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.0896,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.0904,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.4836,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.45145,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 14.09645,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 14.1219,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6777.8569,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6078.7291,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7364.0098,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7366.99895,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 54.261,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 54.3855,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.6765,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.899,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 34.5855,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 34.5985,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 667.178,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 635.794,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 44.942,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 44.8355,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4268.3105,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4293.981,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.3195,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.018,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.4975,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.244,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5641.838,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2573.652,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 387.666,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 673.231,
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
          "id": "c5089d5232fb5947ad9f1e24d9dc7e2aa9bf13f1",
          "message": "Merge pull request #657 from xalestar/fork-counter\n\nEnable CNTVCT in fork children",
          "timestamp": "2026-12-30T06:04:18+08:00",
          "tree_id": "7cd972c057a06f58600bc69138969d7d1e87d4e0",
          "url": "https://github.com/sysprog21/elfuse/commit/c5089d5232fb5947ad9f1e24d9dc7e2aa9bf13f1"
        },
        "date": 1798582665753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0236,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.98305,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.98,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.08625,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.08455,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.44915,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.4664,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 14.06425,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 14.04135,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6379.56375,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6476.98325,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7130.771,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7071.52885,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 54.35,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 54.3645,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.8995,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.749,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 36.049,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 36.181,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 638.1485,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 648.2615,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 40.5065,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 41.3105,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4457.941,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4447.666,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 19.8,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 19.7825,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.2805,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 69.505,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5656.343,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2596.067,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 488.171,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 646.908,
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
          "id": "b4b89fcbe9ec0be5fcfe2d9e0f8c1e30793fcbe2",
          "message": "Merge pull request #563 from moltocantabile/feature/rosetta-image-placement\n\nPlace Rosetta arenas around fixed ELF images",
          "timestamp": "2026-12-30T06:48:06+08:00",
          "tree_id": "9cc8d23f0e9b4a676cecc922dbbe351dad71ee58",
          "url": "https://github.com/sysprog21/elfuse/commit/b4b89fcbe9ec0be5fcfe2d9e0f8c1e30793fcbe2"
        },
        "date": 1798586213897,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "lmbench.lat_syscall.null",
            "value": 0.0239,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.null (base)",
            "value": 0.0238,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read",
            "value": 0.98315,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.read (base)",
            "value": 0.9835,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write",
            "value": 1.09595,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.write (base)",
            "value": 1.09235,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat",
            "value": 2.35875,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.stat (base)",
            "value": 2.3537,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open",
            "value": 13.26935,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_syscall.open (base)",
            "value": 13.27405,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork",
            "value": 6714.9671,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.fork (base)",
            "value": 6752.01195,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec",
            "value": 7990.36895,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_proc.exec (base)",
            "value": 7624.71015,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create",
            "value": 52.6635,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.create (base)",
            "value": 52.737,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete",
            "value": 38.547,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "lmbench.lat_fs.delete (base)",
            "value": 38.214,
            "unit": "us",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms",
            "value": 35.061,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.git_status_ms (base)",
            "value": 35.2405,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms",
            "value": 646.7645,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.make_ms (base)",
            "value": 636.1385,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms",
            "value": 42.56,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.python_startup_ms (base)",
            "value": 42.447,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms",
            "value": 4124.702,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.ripgrep_ms (base)",
            "value": 4142.9905,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms",
            "value": 20.464,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.startup_ms (base)",
            "value": 20.236,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms",
            "value": 70.2705,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "applications.zstd_ms (base)",
            "value": 70.867,
            "unit": "ms",
            "extra": "median of 6 rounds"
          },
          {
            "name": "oci.c_compile_ms",
            "value": 5716.811,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.jvm_ms",
            "value": 2615.523,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.node_ms",
            "value": 499.945,
            "unit": "ms",
            "extra": "median of 10 samples"
          },
          {
            "name": "oci.python_ms",
            "value": 649.534,
            "unit": "ms",
            "extra": "median of 10 samples"
          }
        ]
      }
    ]
  }
}