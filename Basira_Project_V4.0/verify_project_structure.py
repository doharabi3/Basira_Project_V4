#!/usr/bin/env python3
"""
Basira Project Structure Verifier
==================================
This script checks if your project has all required files and folders.

Usage:
    python verify_project_structure.py

Author: Basira Team
Date: November 21, 2025
"""

import os
import sys
from pathlib import Path
from typing import Dict, List, Tuple

# Color codes for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'
    BOLD = '\033[1m'
    END = '\033[0m'

def print_header(text: str):
    """Print a formatted header."""
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'=' * 70}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.BLUE}{text:^70}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.BLUE}{'=' * 70}{Colors.END}\n")

def print_success(text: str):
    """Print success message."""
    print(f"{Colors.GREEN}✓ {text}{Colors.END}")

def print_error(text: str):
    """Print error message."""
    print(f"{Colors.RED}✗ {text}{Colors.END}")

def print_warning(text: str):
    """Print warning message."""
    print(f"{Colors.YELLOW}⚠ {text}{Colors.END}")

def print_info(text: str):
    """Print info message."""
    print(f"{Colors.CYAN}ℹ {text}{Colors.END}")

# Expected project structure
EXPECTED_STRUCTURE = {
    'ai-service': {
        'type': 'folder',
        'critical': True,
        'description': 'AI service for speech processing',
        'files': {
            'app.py': {'critical': True, 'description': 'Main Flask application'},
            'requirements.txt': {'critical': True, 'description': 'Python dependencies'},
            'deploy.sh': {'critical': False, 'description': 'Deployment script'},
            'Dockerfile': {'critical': False, 'description': 'Docker configuration'},
            '.env.template': {'critical': False, 'description': 'Environment template'},
        },
        'folders': {
            'services': {
                'critical': True,
                'description': 'Core AI services',
                'files': {
                    '__init__.py': {'critical': True, 'description': 'Package initializer'},
                    'speech_processor.py': {'critical': True, 'description': 'Whisper integration'},
                    'quran_api.py': {'critical': True, 'description': 'Quran API client'},
                    'comparator.py': {'critical': True, 'description': 'Text comparison'},
                }
            },
            'utils': {
                'critical': True,
                'description': 'Utility functions',
                'files': {
                    '__init__.py': {'critical': True, 'description': 'Package initializer'},
                    'helpers.py': {'critical': True, 'description': 'Helper functions'},
                }
            }
        }
    },
    'frontend': {
        'type': 'folder',
        'critical': True,
        'description': 'React frontend application',
        'files': {
            'package.json': {'critical': True, 'description': 'Node.js dependencies'},
            'package-lock.json': {'critical': False, 'description': 'Dependency lock file'},
            'vite.config.ts': {'critical': True, 'description': 'Vite configuration'},
            'tsconfig.json': {'critical': True, 'description': 'TypeScript configuration'},
            'tsconfig.node.json': {'critical': True, 'description': 'TypeScript Node config'},
            'tailwind.config.js': {'critical': True, 'description': 'Tailwind CSS config'},
            'postcss.config.js': {'critical': True, 'description': 'PostCSS config'},
            'index.html': {'critical': True, 'description': 'Main HTML file'},
            '.env.template': {'critical': False, 'description': 'Environment template'},
            '.env.local': {'critical': False, 'description': 'Environment variables (create this!)'},
        },
        'folders': {
            'src': {
                'critical': True,
                'description': 'Source code',
                'files': {
                    'main.tsx': {'critical': True, 'description': 'Entry point'},
                    'App.tsx': {'critical': True, 'description': 'Main app component'},
                    'index.css': {'critical': True, 'description': 'Global styles'},
                },
                'folders': {
                    'components': {
                        'critical': True,
                        'description': 'Reusable UI components',
                        'files': {
                            'ErrorBoundary.tsx': {'critical': True, 'description': 'Error handler'},
                            'LoadingSpinner.tsx': {'critical': True, 'description': 'Loading indicator'},
                            'ProtectedRoute.tsx': {'critical': True, 'description': 'Route protection'},
                            'Toaster.tsx': {'critical': True, 'description': 'Toast notifications'},
                        }
                    },
                    'context': {
                        'critical': True,
                        'description': 'React context providers',
                        'files': {
                            'AuthContext.tsx': {'critical': True, 'description': 'Authentication context'},
                        }
                    },
                    'layouts': {
                        'critical': True,
                        'description': 'Page layouts',
                        'files': {
                            'MainLayout.tsx': {'critical': True, 'description': 'Main layout template'},
                        }
                    },
                    'lib': {
                        'critical': True,
                        'description': 'Library configurations',
                        'files': {
                            'firebase.ts': {'critical': True, 'description': 'Firebase config'},
                        }
                    },
                    'routes': {
                        'critical': True,
                        'description': 'Page components',
                        'files': {
                            'HomePage.tsx': {'critical': True, 'description': 'Home page'},
                            'LoginPage.tsx': {'critical': True, 'description': 'Login page'},
                            'ProfilePage.tsx': {'critical': True, 'description': 'Profile page'},
                            'LessonsPage.tsx': {'critical': True, 'description': 'Lessons page'},
                            'RecordingPage.tsx': {'critical': True, 'description': 'Recording page'},
                            'FeedbackPage.tsx': {'critical': True, 'description': 'Feedback page'},
                            'ProgressPage.tsx': {'critical': True, 'description': 'Progress page'},
                            'SettingsPage.tsx': {'critical': True, 'description': 'Settings page'},
                            'LiveSessionPage.tsx': {'critical': False, 'description': 'Live session page'},
                            'PalestinePage.tsx': {'critical': False, 'description': 'Palestine page'},
                        }
                    },
                    'types': {
                        'critical': True,
                        'description': 'TypeScript type definitions',
                        'files': {
                            'index.ts': {'critical': True, 'description': 'Type definitions'},
                        }
                    }
                }
            },
            'public': {
                'critical': False,
                'description': 'Static assets',
                'files': {}
            }
        }
    },
    'database': {
        'type': 'folder',
        'critical': True,
        'description': 'Database scripts and configuration',
        'files': {},
        'folders': {
            'scripts': {
                'critical': True,
                'description': 'Database seeding scripts',
                'files': {
                    'seed-lessons.js': {'critical': True, 'description': 'Seeds Quran lessons'},
                }
            },
            'rules': {
                'critical': False,
                'description': 'Firebase security rules',
                'files': {}
            }
        }
    },
    'functions': {
        'type': 'folder',
        'critical': False,
        'description': 'Cloud functions (optional)',
        'files': {
            'package.json': {'critical': False, 'description': 'Dependencies'},
            'tsconfig.json': {'critical': False, 'description': 'TypeScript config'},
        },
        'folders': {
            'src': {
                'critical': False,
                'description': 'Function source code',
                'files': {
                    'index.ts': {'critical': False, 'description': 'Functions entry point'},
                }
            }
        }
    }
}

ROOT_FILES = {
    'README.md': {'critical': True, 'description': 'Project overview'},
    'INTEGRATION-GUIDE.md': {'critical': False, 'description': 'Integration guide'},
    'START-HERE.md': {'critical': False, 'description': 'Quick start guide'},
    'setup-basira.sh': {'critical': False, 'description': 'Setup script (Linux/Mac)'},
    'setup-ai-service.sh': {'critical': False, 'description': 'AI service setup'},
    'setup-ai-service.bat': {'critical': False, 'description': 'AI service setup (Windows)'},
    'run-ai-service.bat': {'critical': False, 'description': 'Run AI service (Windows)'},
    '.gitignore': {'critical': False, 'description': 'Git ignore file'},
}

class ProjectVerifier:
    def __init__(self, project_root: str):
        self.project_root = Path(project_root).resolve()
        self.missing_critical = []
        self.missing_optional = []
        self.found_files = []
        self.found_folders = []
        
    def verify(self) -> Tuple[bool, Dict]:
        """Verify the entire project structure."""
        print_header("🕌 BASIRA PROJECT STRUCTURE VERIFIER")
        print_info(f"Project Root: {self.project_root}\n")
        
        if not self.project_root.exists():
            print_error(f"Project root does not exist: {self.project_root}")
            return False, {}
        
        # Check root files
        print_header("📄 Checking Root Files")
        self._check_root_files()
        
        # Check main structure
        print_header("📁 Checking Project Structure")
        self._check_structure(self.project_root, EXPECTED_STRUCTURE)
        
        # Generate report
        return self._generate_report()
    
    def _check_root_files(self):
        """Check root level files."""
        for filename, info in ROOT_FILES.items():
            filepath = self.project_root / filename
            if filepath.exists():
                print_success(f"{filename} - {info['description']}")
                self.found_files.append(filename)
            else:
                if info['critical']:
                    print_error(f"{filename} - MISSING (CRITICAL)")
                    self.missing_critical.append(filename)
                else:
                    print_warning(f"{filename} - Missing (optional)")
                    self.missing_optional.append(filename)
    
    def _check_structure(self, base_path: Path, structure: Dict, indent: int = 0):
        """Recursively check the project structure."""
        for name, config in structure.items():
            current_path = base_path / name
            prefix = "  " * indent
            
            if config['type'] == 'folder':
                if current_path.exists() and current_path.is_dir():
                    print_success(f"{prefix}{name}/ - {config['description']}")
                    self.found_folders.append(str(current_path.relative_to(self.project_root)))
                    
                    # Check files in this folder
                    if 'files' in config:
                        for filename, file_info in config['files'].items():
                            filepath = current_path / filename
                            if filepath.exists():
                                print_success(f"{prefix}  ├─ {filename} - {file_info['description']}")
                                self.found_files.append(str(filepath.relative_to(self.project_root)))
                            else:
                                if file_info['critical']:
                                    print_error(f"{prefix}  ├─ {filename} - MISSING (CRITICAL)")
                                    self.missing_critical.append(str(filepath.relative_to(self.project_root)))
                                else:
                                    print_warning(f"{prefix}  ├─ {filename} - Missing (optional)")
                                    self.missing_optional.append(str(filepath.relative_to(self.project_root)))
                    
                    # Check subfolders
                    if 'folders' in config:
                        for subfolder_name, subfolder_config in config['folders'].items():
                            subfolder_path = current_path / subfolder_name
                            if subfolder_path.exists():
                                print_success(f"{prefix}  └─ {subfolder_name}/ - {subfolder_config['description']}")
                                self.found_folders.append(str(subfolder_path.relative_to(self.project_root)))
                                
                                # Check files in subfolder
                                if 'files' in subfolder_config:
                                    for filename, file_info in subfolder_config['files'].items():
                                        filepath = subfolder_path / filename
                                        if filepath.exists():
                                            print_success(f"{prefix}     ├─ {filename} - {file_info['description']}")
                                            self.found_files.append(str(filepath.relative_to(self.project_root)))
                                        else:
                                            if file_info['critical']:
                                                print_error(f"{prefix}     ├─ {filename} - MISSING (CRITICAL)")
                                                self.missing_critical.append(str(filepath.relative_to(self.project_root)))
                                            else:
                                                print_warning(f"{prefix}     ├─ {filename} - Missing (optional)")
                                                self.missing_optional.append(str(filepath.relative_to(self.project_root)))
                            else:
                                if subfolder_config['critical']:
                                    print_error(f"{prefix}  └─ {subfolder_name}/ - MISSING (CRITICAL)")
                                    self.missing_critical.append(str(subfolder_path.relative_to(self.project_root)))
                                else:
                                    print_warning(f"{prefix}  └─ {subfolder_name}/ - Missing (optional)")
                                    self.missing_optional.append(str(subfolder_path.relative_to(self.project_root)))
                else:
                    if config['critical']:
                        print_error(f"{prefix}{name}/ - MISSING (CRITICAL)")
                        self.missing_critical.append(str(current_path.relative_to(self.project_root)))
                    else:
                        print_warning(f"{prefix}{name}/ - Missing (optional)")
                        self.missing_optional.append(str(current_path.relative_to(self.project_root)))
    
    def _generate_report(self) -> Tuple[bool, Dict]:
        """Generate final report."""
        print_header("📊 VERIFICATION REPORT")
        
        total_found = len(self.found_files) + len(self.found_folders)
        total_missing_critical = len(self.missing_critical)
        total_missing_optional = len(self.missing_optional)
        
        print(f"\n{Colors.BOLD}Statistics:{Colors.END}")
        print(f"  {Colors.GREEN}✓ Found:{Colors.END} {total_found} files/folders")
        print(f"  {Colors.RED}✗ Missing (Critical):{Colors.END} {total_missing_critical}")
        print(f"  {Colors.YELLOW}⚠ Missing (Optional):{Colors.END} {total_missing_optional}")
        
        if total_missing_critical > 0:
            print(f"\n{Colors.BOLD}{Colors.RED}❌ PROJECT IS INCOMPLETE!{Colors.END}")
            print(f"\n{Colors.BOLD}Missing Critical Files/Folders:{Colors.END}")
            for item in self.missing_critical:
                print(f"  {Colors.RED}✗{Colors.END} {item}")
            
            print(f"\n{Colors.BOLD}Action Required:{Colors.END}")
            print(f"  1. Ensure all files are downloaded from the project repository")
            print(f"  2. Check that you're in the correct project directory")
            print(f"  3. Review the project setup guide")
            
            return False, {
                'status': 'incomplete',
                'found': total_found,
                'missing_critical': total_missing_critical,
                'missing_optional': total_missing_optional,
                'missing_critical_list': self.missing_critical,
                'missing_optional_list': self.missing_optional
            }
        
        elif total_missing_optional > 0:
            print(f"\n{Colors.BOLD}{Colors.YELLOW}⚠ PROJECT IS MOSTLY COMPLETE{Colors.END}")
            print(f"\n{Colors.BOLD}Missing Optional Files/Folders:{Colors.END}")
            for item in self.missing_optional:
                print(f"  {Colors.YELLOW}⚠{Colors.END} {item}")
            
            print(f"\n{Colors.BOLD}Note:{Colors.END}")
            print(f"  Optional files are not required for basic functionality.")
            print(f"  You can proceed with the setup.")
            
            return True, {
                'status': 'mostly_complete',
                'found': total_found,
                'missing_critical': 0,
                'missing_optional': total_missing_optional,
                'missing_optional_list': self.missing_optional
            }
        
        else:
            print(f"\n{Colors.BOLD}{Colors.GREEN}✅ PROJECT IS COMPLETE!{Colors.END}")
            print(f"\n{Colors.BOLD}Next Steps:{Colors.END}")
            print(f"  1. Install dependencies (npm install, pip install)")
            print(f"  2. Configure environment variables (.env.local)")
            print(f"  3. Set up Firebase")
            print(f"  4. Run the project")
            print(f"\n  See: BASIRA_COMPLETE_SETUP_GUIDE.md for detailed instructions")
            
            return True, {
                'status': 'complete',
                'found': total_found,
                'missing_critical': 0,
                'missing_optional': 0
            }

def generate_tree(directory: Path, prefix: str = "", is_last: bool = True, max_depth: int = 3, current_depth: int = 0) -> str:
    """Generate a visual tree structure of the directory."""
    if current_depth >= max_depth:
        return ""
    
    output = []
    
    try:
        items = sorted(directory.iterdir(), key=lambda x: (not x.is_dir(), x.name))
        
        # Filter out common directories to ignore
        ignore_dirs = {'node_modules', '__pycache__', '.git', 'venv', '.venv', 'dist', 'build', '.next'}
        items = [item for item in items if item.name not in ignore_dirs]
        
        for index, item in enumerate(items):
            is_last_item = index == len(items) - 1
            current_prefix = "└── " if is_last_item else "├── "
            
            if item.is_dir():
                output.append(f"{prefix}{current_prefix}{item.name}/")
                extension = "    " if is_last_item else "│   "
                output.append(generate_tree(item, prefix + extension, is_last_item, max_depth, current_depth + 1))
            else:
                output.append(f"{prefix}{current_prefix}{item.name}")
    except PermissionError:
        pass
    
    return "\n".join(filter(None, output))

def save_tree_to_file(project_root: Path):
    """Save the project tree to a file."""
    output_file = project_root / "PROJECT_TREE.txt"
    
    tree_content = f"""
PROJECT TREE - Basira Project
Generated: {Path.cwd()}
{'=' * 70}

{project_root.name}/
{generate_tree(project_root, "", True, max_depth=4)}

{'=' * 70}
Generated with verify_project_structure.py
"""
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(tree_content)
    
    print_success(f"\nProject tree saved to: {output_file}")

def main():
    """Main execution function."""
    print(f"{Colors.BOLD}{Colors.CYAN}")
    print("""
    ╔═══════════════════════════════════════════════════════════════╗
    ║                                                               ║
    ║            🕌 BASIRA PROJECT STRUCTURE VERIFIER 🕌            ║
    ║                                                               ║
    ║         Checking if your project is complete...              ║
    ║                                                               ║
    ╚═══════════════════════════════════════════════════════════════╝
    """)
    print(Colors.END)
    
    # Get project root
    if len(sys.argv) > 1:
        project_root = sys.argv[1]
    else:
        project_root = input(f"{Colors.BOLD}Enter project root path (or press Enter for current directory): {Colors.END}").strip()
        if not project_root:
            project_root = os.getcwd()
    
    project_root = Path(project_root).resolve()
    
    # Verify structure
    verifier = ProjectVerifier(project_root)
    success, report = verifier.verify()
    
    # Ask if user wants to save tree
    print("\n")
    save_tree = input(f"{Colors.BOLD}Do you want to save the project tree to a file? (y/n): {Colors.END}").strip().lower()
    if save_tree == 'y':
        save_tree_to_file(project_root)
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()