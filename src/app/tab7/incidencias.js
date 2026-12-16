class IncidenciaApp {
  private formContainer: HTMLElement;

  constructor() {
    this.setupServiceWorker();
    this.attachEvents();
    this.formContainer = document.getElementById('incidencia-numero')!;
  }

  private attachEvents(): void {
    const form = document.getElementById('incidencia-form') as HTMLFormElement;
    form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  private handleSubmit(e: Event): void {
    e.preventDefault();
    
    if (this.validateForm()) {
      const numeroIncidencia = 'INC-' + Date.now();
      this.showMessage(`✅ Solicitud enviada (Nº: ${numeroIncidencia})`, true);
      (e.target as HTMLFormElement).reset();
    } else {
      this.showMessage('❌ Complete todos los campos requeridos', false);
    }
  }

  private validateForm(): boolean {
    // Lógica de validación
    return (document.getElementById('nombre') as HTMLInputElement).value.trim() !== '';
  }

  private showMessage(text: string, isSuccess: boolean): void {
    this.formContainer.innerHTML = `
      <div class="mensaje ${isSuccess ? 'exito' : 'error'}">
        ${text}
      </div>
    `;
    
    setTimeout(() => {
      this.formContainer.innerHTML = '';
    }, 5000);
  }

  private setupServiceWorker(): void {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('ServiceWorker registrado');
          })
          .catch(err => {
            console.error('Error al registrar:', err);
          });
      });
    }
  }
}

// Inicializar la aplicación
new IncidenciaApp();
