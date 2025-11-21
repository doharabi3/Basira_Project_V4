"""
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║  BASIRA PROJECT - FOLDER STRUCTURE CREATOR               ║
║  Version: 3.0                                            ║
║  Double-click this file to create all project folders   ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝

INSTRUCTIONS:
1. Save this file anywhere on your computer
2. Double-click it to run
3. It will create C:\Basira_Project_V3.0 with all folders
4. Wait for "SUCCESS!" message
5. Press Enter to close

"""

import os
import sys

def create_folder_structure():
    """Create all folders for Basira Project V3.0"""
    
    # Base directory
    base_path = r"C:\Basira_Project_V3.0"
    
    # All folders to create
    folders = [
        # Root directories
        base_path,
        
        # Frontend structure
        os.path.join(base_path, "frontend"),
        os.path.join(base_path, "frontend", "public"),
        os.path.join(base_path, "frontend", "src"),
        os.path.join(base_path, "frontend", "src", "components"),
        os.path.join(base_path, "frontend", "src", "context"),
        os.path.join(base_path, "frontend", "src", "layouts"),
        os.path.join(base_path, "frontend", "src", "lib"),
        os.path.join(base_path, "frontend", "src", "routes"),
        os.path.join(base_path, "frontend", "src", "types"),
        
        # Functions structure
        os.path.join(base_path, "functions"),
        os.path.join(base_path, "functions", "src"),
        os.path.join(base_path, "functions", "src", "api"),
        os.path.join(base_path, "functions", "src", "triggers"),
        os.path.join(base_path, "functions", "src", "types"),
        
        # AI Service structure
        os.path.join(base_path, "ai-service"),
        os.path.join(base_path, "ai-service", "services"),
        os.path.join(base_path, "ai-service", "utils"),
        os.path.join(base_path, "ai-service", "templates"),
        
        # Database structure
        os.path.join(base_path, "database"),
        os.path.join(base_path, "database", "scripts"),
        os.path.join(base_path, "database", "rules"),
        
        # Documentation
        os.path.join(base_path, "docs"),
    ]
    
    print("=" * 60)
    print("  BASIRA PROJECT V3.0 - FOLDER CREATOR")
    print("=" * 60)
    print()
    print("Creating folder structure at:")
    print(f"  {base_path}")
    print()
    print("Creating folders...")
    print()
    
    created_count = 0
    skipped_count = 0
    
    for folder in folders:
        try:
            if not os.path.exists(folder):
                os.makedirs(folder)
                folder_name = folder.replace(base_path, "").strip(os.sep)
                if folder_name:  # Don't print empty string for base path
                    print(f"  ✓ Created: {folder_name}")
                created_count += 1
            else:
                skipped_count += 1
        except Exception as e:
            print(f"  ✗ Error creating {folder}: {e}")
            return False
    
    print()
    print("=" * 60)
    print("  ✓ SUCCESS! ALL FOLDERS CREATED")
    print("=" * 60)
    print()
    print(f"Total folders created: {created_count}")
    if skipped_count > 0:
        print(f"Already existed: {skipped_count}")
    print()
    print("Next Steps:")
    print("1. Open PROJECT_STRUCTURE.md to see where each file goes")
    print("2. Download all code files from the documentation")
    print("3. Copy files to their correct folders")
    print("4. Follow STAGE_1_FRONTEND.md to start building")
    print()
    print("Project location: " + base_path)
    print()
    
    return True

if __name__ == "__main__":
    try:
        success = create_folder_structure()
        if success:
            print("Press Enter to close this window...")
            input()
            sys.exit(0)
        else:
            print("ERROR: Folder creation failed!")
            print("Press Enter to close this window...")
            input()
            sys.exit(1)
    except Exception as e:
        print()
        print("=" * 60)
        print("  ERROR!")
        print("=" * 60)
        print()
        print(f"An error occurred: {e}")
        print()
        print("Please contact support or check the documentation.")
        print()
        print("Press Enter to close this window...")
        input()
        sys.exit(1)
