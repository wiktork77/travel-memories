import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './post-form.html',
  styleUrl: './post-form.scss'
})
export class PostForm {
  newPostContent: string = '';
  selectedFile: File | null = null; // Tu trzymamy informację o pliku

  // Funkcja wywoływana przy wyborze pliku

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      console.log('Wybrano zdjęcie:', file.name);
    }
  }

  addPost() {
    if (this.newPostContent && this.selectedFile) {
      console.log('PUBLIKUJĘ:');
      console.log('Tekst:', this.newPostContent);
      console.log('Plik:', this.selectedFile.name);

      // Czyszczenie po wysłaniu
      this.resetForm();
    }
  }

  resetForm() {
    this.newPostContent = '';
    this.selectedFile = null;

    // Resetowanie inputa typu file w HTML (bo on sam z siebie nie reaguje na null w zmiennej)
    const fileInput = document.getElementById('formFile') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }
}
